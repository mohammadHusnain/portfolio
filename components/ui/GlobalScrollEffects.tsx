"use client";

import { useEffect } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/lib/useReducedMotion";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function GlobalScrollEffects() {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const sections = document.querySelectorAll<HTMLElement>("[data-section]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.toggleAttribute("data-inview", entry.isIntersecting);
        });
      },
      {
        rootMargin: "-12% 0px -18% 0px",
        threshold: 0.16,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
    };
  }, []);

  useGSAP(
    () => {
      if (reducedMotion) {
        return;
      }

      const sections = gsap.utils
        .toArray<HTMLElement>("[data-section]")
        .filter((section) => section.id !== "hero");

      sections.forEach((section) => {
        const textLines = section.querySelectorAll<HTMLElement>(
          ".section-kicker, .section-heading, .section-heading + p"
        );
        const cards = section.querySelectorAll<HTMLElement>(
          ".glass-panel, .surface-panel, .skill-node, .project-card, .evolution-card, .deployment-card"
        );

        gsap.fromTo(
          section,
          {
            opacity: 0.82,
            scale: 0.95,
            y: 42,
          },
          {
            duration: 0.95,
            ease: "power3.out",
            opacity: 1,
            scale: 1,
            scrollTrigger: {
              end: "bottom 35%",
              start: "top 82%",
              toggleActions: "play none none reverse",
              trigger: section,
            },
            y: 0,
          }
        );

        if (textLines.length > 0) {
          gsap.fromTo(
            textLines,
            {
              clipPath: "inset(0 0 100% 0)",
              opacity: 0,
              y: 24,
            },
            {
              clipPath: "inset(0 0 0% 0)",
              duration: 0.68,
              ease: "power3.out",
              opacity: 1,
              scrollTrigger: {
                start: "top 78%",
                toggleActions: "play none none reverse",
                trigger: section,
              },
              stagger: 0.09,
              y: 0,
            }
          );
        }

        if (cards.length > 0) {
          gsap.fromTo(
            cards,
            {
              opacity: 0,
              scale: 0.96,
              y: 34,
            },
            {
              duration: 0.72,
              ease: "power3.out",
              opacity: 1,
              scale: 1,
              scrollTrigger: {
                start: "top 76%",
                toggleActions: "play none none reverse",
                trigger: section,
              },
              stagger: 0.07,
              y: 0,
            }
          );
        }
      });

      ScrollTrigger.refresh();
    },
    { dependencies: [reducedMotion] }
  );

  return null;
}
