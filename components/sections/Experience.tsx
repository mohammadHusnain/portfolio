"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { experience } from "@/data/experience";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { cx } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const section = sectionRef.current;

      if (!section || reducedMotion) {
        return;
      }

      const line = section.querySelector(".experience-line-draw");
      const cards = gsap.utils.toArray<HTMLElement>(".experience-card");
      const dots = gsap.utils.toArray<HTMLElement>(".experience-dot");

      gsap.set(line, { scaleY: 0, transformOrigin: "top" });
      gsap.set(cards, { opacity: 0, y: 34 });
      gsap.set(dots, { opacity: 0, scale: 0.45 });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 68%",
          end: "bottom 42%",
          scrub: 0.65,
        },
      });

      timeline
        .to(line, { ease: "none", scaleY: 1, duration: 1 })
        .to(
          dots,
          {
            duration: 0.22,
            ease: "back.out(2.2)",
            opacity: 1,
            scale: 1,
            stagger: 0.24,
          },
          0.12
        )
        .to(
          cards,
          {
            duration: 0.44,
            ease: "power2.out",
            opacity: 1,
            stagger: 0.24,
            y: 0,
          },
          0.18
        );
    },
    { dependencies: [reducedMotion], scope: sectionRef }
  );

  return (
    <section
      className="section-pad scroll-mt-18"
      data-section="experience"
      id="experience"
      ref={sectionRef}
    >
      <div className="portfolio-container-narrow">
        <p className="section-kicker">EXPERIENCE</p>
        <h2 className="section-heading">Recent roles</h2>

        <ol className="relative mt-12 space-y-6">
          <span
            aria-hidden="true"
            className="absolute left-0 top-0 h-full w-px bg-border/65"
          />
          <span
            aria-hidden="true"
            className="experience-line-draw absolute left-0 top-0 h-full w-px bg-accent shadow-glow"
          />
          {experience.map((role) => {
            const isCurrentRole = role.endDate?.toLowerCase() === "present";

            return (
              <li className="relative pl-6 sm:pl-10" key={role.id}>
                <div
                  className={cx(
                    "experience-dot absolute -left-1.5 top-7 h-3 w-3 rounded-full border border-accent bg-background shadow-glow",
                    isCurrentRole && "active-role-dot"
                  )}
                />
                <article className="experience-card surface-panel p-6 sm:p-8">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="font-display text-h4 font-semibold text-foreground">
                        {role.role}
                      </h3>
                      <p className="mt-2 text-small font-semibold uppercase text-muted">
                        {role.company} - {role.location}
                      </p>
                    </div>
                    <p className="text-small font-semibold text-amber">
                      {role.startDate} - {role.endDate}
                    </p>
                  </div>

                  <ul className="mt-6 grid gap-3 text-small text-muted">
                    {role.achievements.map((achievement) => (
                      <li
                        className="border-l border-accent/35 pl-4"
                        key={achievement}
                      >
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
