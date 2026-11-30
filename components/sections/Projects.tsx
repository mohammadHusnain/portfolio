"use client";

import type { PanInfo } from "framer-motion";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { projects } from "@/data/projects";
import { useCountUp } from "@/lib/motion";

function getClosestCardIndex(container: HTMLDivElement) {
  const cards = Array.from(
    container.querySelectorAll<HTMLElement>("[data-project-card]")
  );
  const containerCenter = container.scrollLeft + container.clientWidth / 2;

  return cards.reduce(
    (closest, card, index) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const distance = Math.abs(cardCenter - containerCenter);

      return distance < closest.distance ? { distance, index } : closest;
    },
    { distance: Number.POSITIVE_INFINITY, index: 0 }
  ).index;
}

function ProjectsShippedCounter() {
  const counterRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const count = useCountUp(isVisible ? 15 : 0, 1200);

  useEffect(() => {
    const counter = counterRef.current;

    if (!counter) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(counter);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div className="mx-auto mt-8 text-center" data-reveal-item ref={counterRef}>
      <p className="bg-[linear-gradient(90deg,#E8DCC8,#701F35,#ffffff)] bg-clip-text font-display text-h2 font-bold leading-none text-transparent drop-shadow-[0_0_22px_rgba(232,220,200,0.2)]">
        {count}+
      </p>
      <p className="mt-2 text-small font-bold uppercase text-muted">
        Projects Shipped
      </p>
    </div>
  );
}

export function Projects() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const container = carouselRef.current;

    if (!container) {
      return;
    }

    const currentContainer = container;
    let frameId = 0;

    function updateActiveIndex() {
      window.cancelAnimationFrame(frameId);
      frameId = window.requestAnimationFrame(() => {
        setActiveIndex(getClosestCardIndex(currentContainer));
      });
    }

    updateActiveIndex();
    currentContainer.addEventListener("scroll", updateActiveIndex, {
      passive: true,
    });
    window.addEventListener("resize", updateActiveIndex);

    return () => {
      window.cancelAnimationFrame(frameId);
      currentContainer.removeEventListener("scroll", updateActiveIndex);
      window.removeEventListener("resize", updateActiveIndex);
    };
  }, []);

  function handleDrag(
    _: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) {
    if (!carouselRef.current) {
      return;
    }

    carouselRef.current.scrollLeft -= info.delta.x;
  }

  return (
    <section
      className="section-pad scroll-mt-18"
      data-section="projects"
      id="projects"
    >
      <div className="portfolio-container relative z-10">
        <div className="mx-auto max-w-3xl text-center" data-reveal-item>
          <p className="section-kicker">SIDE PROJECTS</p>
          <SplitHeading
            accent="Builds"
            accentStyle="gradient-amber-white"
            className="mx-auto"
            lead="Independent"
          />
          <ProjectsShippedCounter />
        </div>
      </div>

      <div
        aria-label="Selected projects carousel"
        className="relative z-10 mt-10 overflow-x-auto pb-8 horizontal-snap px-3 sm:mt-12 sm:px-[max(1rem,calc((100vw-54rem)/2))]"
        ref={carouselRef}
      >
        <motion.div
          className="flex cursor-grab gap-4 active:cursor-grabbing sm:gap-7"
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0}
          dragMomentum={false}
          onDrag={handleDrag}
        >
          {projects.map((project, index) => (
            <div
              className="min-w-0 shrink-0 basis-[88vw] snap-center sm:basis-[36rem] lg:basis-[48rem]"
              data-project-card
              data-reveal-item
              key={project.id}
            >
              <ProjectCard
                active={activeIndex === index}
                index={index}
                project={project}
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
