"use client";

import { useEffect, useRef, useState } from "react";
import { BriefcaseBusiness, Code2, FolderKanban } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { experience } from "@/data/experience";
import { profile } from "@/data/profile";
import { skills } from "@/data/skills";
import { useCountUp } from "@/lib/motion";
import { getExperienceYearCount, getTechnologyCount } from "@/lib/stats";

interface AboutStat {
  icon: LucideIcon;
  label: string;
  suffix: string;
  value: number;
}

function AboutStatCard({ stat }: { stat: AboutStat }) {
  const cardRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const value = useCountUp(isVisible ? stat.value : 0, 1200);
  const Icon = stat.icon;

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  return (
    <article className="glass-panel glass-cool p-4 sm:p-5" data-reveal-item ref={cardRef}>
      <div className="flex items-center gap-3">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-accent/10 text-accent shadow-inset">
          <Icon aria-hidden={true} className="h-5 w-5" />
        </span>
        <p className="text-small font-semibold uppercase text-muted">
          {stat.label}
        </p>
      </div>
      <p className="mt-4 font-display text-h3 font-bold text-foreground sm:mt-5">
        {value}
        {stat.suffix}
      </p>
    </article>
  );
}

export function About() {
  const stats: AboutStat[] = [
    {
      icon: BriefcaseBusiness,
      label: "Years experience",
      suffix: "+",
      value: getExperienceYearCount(experience),
    },
    {
      icon: FolderKanban,
      label: "Projects shipped",
      suffix: "+",
      value: 15,
    },
    {
      icon: Code2,
      label: "Technologies",
      suffix: "",
      value: getTechnologyCount(skills),
    },
  ];

  return (
    <section className="section-pad scroll-mt-18" data-section="about" id="about">
      <div className="portfolio-container relative z-10">
        <div data-reveal-item>
          <p className="section-kicker">PROFILE</p>
          <SplitHeading
            accent="building end-to-end web applications."
            accentStyle="amber"
            lead="Full stack engineer"
          />
          <p className="mt-5 max-w-3xl text-small text-muted sm:mt-6 sm:text-body">
            {profile.aboutSummary}
          </p>

          <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-3">
            {stats.map((stat) => (
              <AboutStatCard key={stat.label} stat={stat} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
