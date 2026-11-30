"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { cx } from "@/lib/utils";

interface Milestone {
  number: string;
  title: string;
  period: string;
  description: string;
  details: string[];
  logo?: string;
  logoAlt?: string;
  logoSize?: number;
  glowColor?: string;
}

const milestones: Milestone[] = [
  {
    number: "01",
    title: "Software Engineering Foundations",
    period: "",
    description:
      "Built a rigorous academic foundation at COMSATS University Islamabad.",
    details: [
      "BS Software Engineering, CGPA 3.13/4.0",
      "Data Structures, Algorithms, OOP, Software Design",
      "Web fundamentals: HTML, CSS, JavaScript, React",
    ],
  },
  {
    number: "02",
    title: "Practical Development",
    period: "",
    description:
      "Translated theory into working full-stack products and earned professional certifications.",
    details: [
      "Shipped SkillSwap and independent projects end-to-end",
      "Next.js, Advanced React, Responsive Web Design certifications",
      "Frontend, backend, database, and API integration",
    ],
    logo: "/logos/comsats.png",
    logoAlt: "COMSATS University",
    logoSize: 44,
    glowColor: "30,80,180",
  },
  {
    number: "03",
    title: "Professional Engineering",
    period: "May 2024 – Sep 2024",
    description:
      "First professional role — building production applications in an Agile team.",
    details: [
      "Full Stack Developer Intern at Adam Technologies",
      "5+ production web applications shipped",
      "Lighthouse optimisation, payment & mapping API integrations",
    ],
    logo: "/logos/adam-tech.png",
    logoAlt: "Adam Technologies",
    logoSize: 52,
    glowColor: "200,40,40",
  },
  {
    number: "04",
    title: "Full-Stack Engineering",
    period: "Sep 2025 – Jun 2026",
    description:
      "Owned full-stack features across multiple production modules.",
    details: [
      "Full Stack Developer at BugMonks",
      "Reusable TypeScript component library across 3 modules",
      "REST API design, Zod validation, JWT auth — zero auth bugs",
    ],
    logo: "/logos/bugmonks.png",
    logoAlt: "BugMonks",
    logoSize: 52,
    glowColor: "220,120,20",
  },
  {
    number: "05",
    title: "Product Engineering",
    period: "Jul 2026 – Present",
    description:
      "Leading end-to-end product delivery — from requirements to production release.",
    details: [
      "Full Stack Engineer at TamannaLabs",
      "TamannaMap: map-based real-estate platform for UAE agencies",
      "Ezelogs: construction-tech SaaS unifying project lifecycle",
    ],
    logo: "/logos/tamannalabs.png",
    logoAlt: "TamannaLabs",
    logoSize: 56,
    glowColor: "60,160,80",
  },
];

function BranchNode({
  milestone,
  index,
}: {
  milestone: Milestone;
  index: number;
}) {
  const isLeft = index % 2 === 1;
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const delay = index * 0.15;

  return (
    <div
      ref={ref}
      className={cx(
        "relative grid gap-0 md:grid-cols-[1fr_auto_1fr]",
        "items-start"
      )}
    >
      {/* Left content or spacer */}
      <div
        className={cx(
          "hidden md:block",
          isLeft ? "pr-8 text-right" : ""
        )}
      >
        {isLeft ? (
          <motion.div
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            initial={{ opacity: 0, x: 30 }}
            transition={{ duration: 0.6, delay: delay + 0.2, ease: "easeOut" }}
          >
            <MilestoneCard milestone={milestone} align="right" />
          </motion.div>
        ) : null}
      </div>

      {/* Center trunk node */}
      <div className="relative flex flex-col items-center">
        {/* Branch line going left or right */}
        <motion.div
          animate={inView ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
          className={cx(
            "absolute top-[34px] hidden h-px w-8 md:block",
            isLeft ? "right-full" : "left-full"
          )}
          initial={{ scaleX: 0, opacity: 0 }}
          style={{
            background: "rgb(var(--color-beige) / 0.3)",
            transformOrigin: isLeft ? "right" : "left",
          }}
          transition={{ duration: 0.4, delay: delay + 0.1, ease: "easeOut" }}
        />

        {/* Node circle */}
        <motion.div
          animate={
            inView
              ? { scale: 1, borderColor: milestone.glowColor ? `rgb(${milestone.glowColor} / 0.6)` : "rgb(232 220 200 / 0.5)", backgroundColor: milestone.glowColor ? `rgb(${milestone.glowColor} / 0.1)` : "rgb(232 220 200 / 0.1)" }
              : { scale: 0.75, borderColor: "rgb(232 220 200 / 0.2)", backgroundColor: "transparent" }
          }
          className="relative z-10 flex h-[68px] w-[68px] shrink-0 items-center justify-center overflow-hidden rounded-full border-2 bg-background/40"
          initial={{ scale: 0.75, borderColor: "rgb(232 220 200 / 0.2)", backgroundColor: "transparent" }}
          style={milestone.glowColor ? { boxShadow: `0 0 20px 5px rgba(${milestone.glowColor},0.3), 0 0 40px 10px rgba(${milestone.glowColor},0.15)` } : undefined}
          transition={{ duration: 0.5, delay, ease: "easeOut" }}
          whileHover={{ scale: 1.15 }}
        >
          {milestone.logo ? (
            <Image
              alt={milestone.logoAlt ?? ""}
              className="rounded-full object-contain"
              height={milestone.logoSize ?? 32}
              src={milestone.logo}
              width={milestone.logoSize ?? 32}
            />
          ) : (
            <span className="block h-3 w-3 rounded-full bg-beige" />
          )}
        </motion.div>

        {/* Trunk segment below node */}
        {index < milestones.length - 1 ? (
          <motion.div
            animate={inView ? { opacity: 1, scaleY: 1 } : { opacity: 0, scaleY: 0 }}
            className="w-px flex-1 min-h-[2rem]"
            initial={{ opacity: 0, scaleY: 0 }}
            style={{
              background:
                "linear-gradient(to bottom, rgb(var(--color-beige) / 0.3), rgb(var(--color-beige) / 0.1))",
              transformOrigin: "top",
            }}
            transition={{ duration: 0.6, delay: delay + 0.3, ease: "easeOut" }}
          />
        ) : null}
      </div>

      {/* Right content or spacer */}
      <div
        className={cx(
          "hidden md:block",
          !isLeft ? "pl-8" : ""
        )}
      >
        {!isLeft ? (
          <motion.div
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            initial={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.6, delay: delay + 0.2, ease: "easeOut" }}
          >
            <MilestoneCard milestone={milestone} align="left" />
          </motion.div>
        ) : null}
      </div>

      {/* Mobile content (always below) */}
      <div className="col-span-full pl-14 pt-1 md:hidden">
        <motion.div
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          initial={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.6, delay: delay + 0.2, ease: "easeOut" }}
        >
          <MilestoneCard milestone={milestone} align="left" />
        </motion.div>
      </div>
    </div>
  );
}

function MilestoneCard({
  milestone,
  align,
}: {
  milestone: Milestone;
  align: "left" | "right";
}) {
  return (
    <motion.div
      className={cx(
        "group rounded-panel border border-beige/20 bg-beige/[0.06] p-4 sm:p-5",
        align === "right" ? "md:text-right" : ""
      )}
      whileHover={{
        borderColor: "rgb(232 220 200 / 0.35)",
        backgroundColor: "rgb(232 220 200 / 0.08)",
        y: -2,
      }}
      transition={{ duration: 0.25, ease: "easeOut" }}
    >
      <div
        className={cx(
          "flex items-center gap-3",
          align === "right" ? "md:flex-row-reverse" : ""
        )}
      >
        {milestone.logo ? (
          <span className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full border border-beige/30 bg-beige/10 p-1.5 md:hidden" style={milestone.glowColor ? { boxShadow: `0 0 14px 3px rgba(${milestone.glowColor},0.3)`, borderColor: `rgba(${milestone.glowColor},0.4)` } : undefined}>
            <Image
              alt={milestone.logoAlt ?? ""}
              className="rounded-full object-contain"
              height={44}
              src={milestone.logo}
              width={44}
            />
          </span>
        ) : null}
        <div>
          <p className="text-[0.65rem] font-semibold uppercase tracking-widest text-beige/60">
            {milestone.number}{milestone.period ? ` — ${milestone.period}` : ""}
          </p>
          <h3 className="mt-1 font-serif text-[clamp(1.1rem,2.5vw,1.4rem)] font-bold italic text-beige">
            {milestone.title}
          </h3>
        </div>
      </div>

      <p className="mt-3 text-small text-muted">{milestone.description}</p>

      <ul
        className={cx(
          "mt-3 space-y-1.5",
          align === "right" ? "md:text-right" : ""
        )}
      >
        {milestone.details.map((detail) => (
          <li
            className="text-[0.78rem] leading-relaxed text-beige/70"
            key={detail}
          >
            <span className="mr-1.5 inline-block text-beige/50">—</span>
            {detail}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export function Journey() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trunkRef = useRef<HTMLDivElement>(null);
  const sectionVisible = useInView(sectionRef, { once: true, margin: "-60px" });

  return (
    <section
      className="section-pad scroll-mt-18"
      data-section="journey"
      id="journey"
    >
      <div className="portfolio-container relative z-10">
        <div ref={sectionRef} className="mx-auto max-w-3xl text-center" data-reveal-item>
          <p className="section-kicker">JOURNEY</p>
          <SplitHeading
            accent="Path"
            accentStyle="gradient-coral"
            className="mx-auto"
            lead="Professional"
          />
          <p className="mt-5 max-w-2xl mx-auto text-small text-muted sm:mt-6 sm:text-body">
            From academic foundations to shipping production platforms —
            each stage built on the last.
          </p>
        </div>

        {/* Tree container */}
        <div
          ref={trunkRef}
          className="relative mx-auto mt-12 max-w-4xl sm:mt-16"
        >
          {/* Central trunk line (desktop) */}
          <motion.div
            animate={sectionVisible ? { scaleY: 1, opacity: 1 } : { scaleY: 0, opacity: 0 }}
            className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 md:block"
            initial={{ scaleY: 0, opacity: 0 }}
            style={{
              background:
                "linear-gradient(to bottom, transparent, rgb(var(--color-beige) / 0.25) 10%, rgb(var(--color-beige) / 0.25) 90%, transparent)",
              transformOrigin: "top",
            }}
            transition={{ duration: 1, ease: "easeOut" }}
          />

          {/* Mobile trunk line */}
          <motion.div
            animate={sectionVisible ? { scaleY: 1, opacity: 1 } : { scaleY: 0, opacity: 0 }}
            className="absolute left-5 top-0 h-full w-px md:hidden"
            initial={{ scaleY: 0, opacity: 0 }}
            style={{
              background:
                "linear-gradient(to bottom, transparent, rgb(var(--color-beige) / 0.25) 5%, rgb(var(--color-beige) / 0.25) 95%, transparent)",
              transformOrigin: "top",
            }}
            transition={{ duration: 1, ease: "easeOut" }}
          />

          <div className="relative space-y-6 md:space-y-0">
            {milestones.map((milestone, i) => (
              <BranchNode index={i} key={milestone.number} milestone={milestone} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
