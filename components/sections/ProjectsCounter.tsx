"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/lib/useReducedMotion";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function ProjectsCounter() {
  const counterRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const counter = counterRef.current?.querySelector(".project-count-value");

      if (!counter || reducedMotion) {
        return;
      }

      gsap.set(counter, { innerText: 0 });

      gsap.to(counter, {
        duration: 1.25,
        ease: "power2.out",
        innerText: 10,
        scrollTrigger: {
          trigger: counterRef.current,
          start: "top 78%",
          toggleActions: "play none none reverse",
        },
        snap: {
          innerText: 1,
        },
      });
    },
    { dependencies: [reducedMotion], scope: counterRef }
  );

  return (
    <div
      className="glass-panel glass-cool relative mt-8 inline-flex min-w-64 overflow-hidden p-5"
      ref={counterRef}
    >
      <div aria-hidden="true" className="absolute inset-0">
        {Array.from({ length: 12 }).map((_, index) => (
          <span
            className="absolute h-1 w-1 rounded-full bg-accent/70 shadow-glow"
            key={index}
            style={{
              animation: `float-symbol ${4 + (index % 4)}s ease-in-out infinite`,
              left: `${10 + ((index * 17) % 80)}%`,
              top: `${16 + ((index * 23) % 68)}%`,
            }}
          />
        ))}
      </div>
      <div>
        <p className="font-display text-h2 font-semibold leading-none text-transparent bg-[linear-gradient(90deg,rgb(var(--color-accent)),rgb(var(--color-aqua)),rgb(var(--color-amber)))] bg-clip-text">
          <span className="project-count-value">{reducedMotion ? 10 : 0}</span>+
        </p>
        <p className="mt-2 text-small font-semibold uppercase text-muted">
          Projects Shipped
        </p>
      </div>
    </div>
  );
}
