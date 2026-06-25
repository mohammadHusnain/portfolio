"use client";

import {
  BriefcaseBusiness,
  Code2,
  FolderKanban,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { PlanetarySystem } from "@/components/space/PlanetarySystem";
import {
  CrescentMoon,
  RingedPlanet,
  Starfield,
} from "@/components/space/CelestialDecor";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { experience } from "@/data/experience";
import { profile } from "@/data/profile";
import { skills } from "@/data/skills";
import { useCountUp, useScrollReveal } from "@/lib/motion";
import { getExperienceYearCount, getTechnologyCount } from "@/lib/stats";

interface AboutStat {
  icon: LucideIcon;
  label: string;
  suffix: string;
  value: number;
}

function AboutStatCard({ stat }: { stat: AboutStat }) {
  const value = useCountUp(stat.value, 1200);
  const Icon = stat.icon;

  return (
    <article className="glass-panel glass-cool p-4 sm:p-5" data-reveal-item>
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
  const sectionRef = useScrollReveal<HTMLElement>();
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
    <section
      className="section-pad scroll-mt-18"
      data-section="about"
      id="about"
      ref={sectionRef}
    >
      <div className="celestial-layer">
        <Starfield />
        <CrescentMoon
          className="opacity-70"
          position={{ right: "-1.75rem", top: "5%" }}
        />
        <RingedPlanet
          className="celestial-hide-mobile"
          opacity={0.32}
          position={{ left: "-6rem", bottom: "7%" }}
          size={210}
          tilt={18}
        />
      </div>

      <div className="portfolio-container relative z-10 grid gap-8 lg:grid-cols-[minmax(320px,0.86fr)_minmax(0,1fr)] lg:items-center">
        <PlanetarySystem className="order-2 lg:order-1" />

        <div className="order-1 lg:order-2" data-reveal-item>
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
