"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SkillIcon } from "@/lib/getSkillIcon";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { cx } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface EvolutionMilestone {
  description: string;
  icon: string;
  label: string;
  stack: string;
}

const milestones: EvolutionMilestone[] = [
  {
    description:
      "Built the base with semantic structure, responsive styling, browser behavior, and clean JavaScript thinking. This stage shaped the way I approach readable UI and reliable client-side logic.",
    icon: "Code2",
    label: "Fundamentals",
    stack: "HTML5 / CSS3 / JavaScript",
  },
  {
    description:
      "Moved into component-driven interfaces with reusable UI systems, typed props, routing, and production-ready frontend architecture. I focused on smooth user flows, state clarity, and polished responsive screens.",
    icon: "SiReact",
    label: "Frontend Frameworks",
    stack: "React.js / Next.js / TypeScript",
  },
  {
    description:
      "Designed backend services, REST endpoints, authentication flows, validation layers, and database models. This stage connected product screens to dependable APIs and structured data.",
    icon: "Server",
    label: "Backend APIs",
    stack: "Node.js / Express.js / MongoDB",
  },
  {
    description:
      "Integrated AI-powered product features such as mock interviews, resume analysis, candidate screening, chat interfaces, and evaluation reports. The goal is practical intelligence that helps users make better decisions.",
    icon: "BrainCircuit",
    label: "AI Integrations",
    stack: "AI Apps / Evaluation / Chat Interfaces",
  },
  {
    description:
      "Took applications from local development to production with cloud hosting, DNS, CDN, reverse proxy setup, and repeatable release workflows. This is where full-stack work becomes usable, scalable, and live.",
    icon: "Cloud",
    label: "Deployments",
    stack: "AWS / CloudFront / CI/CD",
  },
];

const orbitParticles = Array.from({ length: 6 }, (_, index) => index);

export function Evolution() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const section = sectionRef.current;

      if (!section || reducedMotion) {
        return;
      }

      const cards = gsap.utils.toArray<HTMLElement>(".evolution-card");
      const dots = gsap.utils.toArray<HTMLElement>(".evolution-dot");
      const line = section.querySelector(".evolution-line-active");
      const heading = section.querySelector(".evolution-heading");

      gsap.set(heading, { opacity: 0, y: 32 });
      gsap.set(line, { scaleY: 0, transformOrigin: "top" });
      gsap.set(dots, { opacity: 0, scale: 0.4 });
      gsap.set(cards, {
        opacity: 0,
        rotateY: (index: number) => (index % 2 === 0 ? -8 : 8),
        x: (index: number) => (index % 2 === 0 ? -24 : 24),
        y: 28,
      });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 70%",
          end: "bottom 28%",
          scrub: 0.75,
        },
      });

      timeline
        .to(heading, {
          duration: 0.2,
          ease: "power2.out",
          opacity: 1,
          y: 0,
        })
        .to(
          line,
          {
            duration: 1,
            ease: "none",
            scaleY: 1,
          },
          0.05
        )
        .to(
          dots,
          {
            duration: 0.2,
            ease: "back.out(2.2)",
            opacity: 1,
            scale: 1,
            stagger: 0.09,
          },
          0.12
        )
        .to(
          cards,
          {
            duration: 0.34,
            ease: "power3.out",
            opacity: 1,
            rotateY: 0,
            stagger: 0.08,
            x: 0,
            y: 0,
          },
          0.16
        );
    },
    { dependencies: [reducedMotion], scope: sectionRef }
  );

  return (
    <section
      className="section-pad relative scroll-mt-18 overflow-hidden"
      data-section="evolution"
      id="evolution"
      ref={sectionRef}
    >
      <div
        aria-hidden="true"
        className="section-depth-field section-depth-field-evolution"
      />
      <div className="portfolio-container">
        <div className="evolution-heading max-w-3xl">
          <p className="section-kicker">EVOLUTION</p>
          <h2 className="section-heading">Learning journey</h2>
          <p className="mt-5 max-w-2xl text-body text-muted">
            A focused path through the stages that shaped my full-stack product
            work.
          </p>
        </div>

        <ol className="relative mt-16 grid gap-8 [perspective:1200px]">
          <span
            aria-hidden="true"
            className="absolute left-5 top-0 h-full w-px bg-border/50 md:left-1/2"
          />
          <span
            aria-hidden="true"
            className="evolution-line-active absolute left-5 top-0 h-full w-px bg-accent shadow-glow md:left-1/2"
          />
          {milestones.map((milestone, index) => {
            const isCurrent = index === milestones.length - 1;
            const alignRight = index % 2 === 1;

            return (
              <li
                className={cx(
                  "relative grid min-w-0 items-center gap-5 pl-14 md:grid-cols-[minmax(0,1fr)_4rem_minmax(0,1fr)] md:pl-0",
                  alignRight ? "md:[&_.evolution-card]:col-start-3" : ""
                )}
                key={milestone.label}
              >
                <span
                  aria-hidden="true"
                  className="evolution-dot absolute left-[0.82rem] top-7 z-10 grid h-9 w-9 place-items-center rounded-full border border-accent bg-background text-accent shadow-glow md:left-1/2 md:-translate-x-1/2"
                >
                  <span className="h-2 w-2 rounded-full bg-accent" />
                </span>
                <article
                  className={cx(
                    "evolution-card animated-glow-card balanced-card surface-panel relative min-w-0 overflow-hidden p-5 md:min-h-32",
                    isCurrent && "evolution-current"
                  )}
                  data-cursor="hover"
                >
                  <div className="particle-burst" aria-hidden="true">
                    {orbitParticles.map((particle) => (
                      <span
                        key={particle}
                        style={{
                          transform: `rotate(${particle * 60}deg) translateX(2.8rem)`,
                        }}
                      />
                    ))}
                  </div>
                  <div className="flex min-w-0 items-start gap-4">
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-control border border-border bg-background/45 text-accent shadow-inset">
                      <SkillIcon
                        className="h-6 w-6 text-current"
                        icon={milestone.icon}
                      />
                    </span>
                    <div className="min-w-0">
                      <p className="text-small font-semibold uppercase text-amber">
                        {milestone.stack}
                      </p>
                      <h3 className="mt-1 font-display text-h4 font-semibold text-foreground">
                        {milestone.label}
                      </h3>
                      <p className="mt-3 max-w-xl text-small text-muted">
                        {milestone.description}
                      </p>
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className="timeline-arrow absolute right-5 top-1/2 hidden -translate-y-1/2 text-accent md:block"
                  >
                    -&gt;
                  </span>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
