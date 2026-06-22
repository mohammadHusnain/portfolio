"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { useLenis } from "@/app/providers";
import { profile } from "@/data/profile";
import { skills as defaultSkillGroups } from "@/data/skills";
import { SkillIcon } from "@/lib/getSkillIcon";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { cx } from "@/lib/utils";
import type { Skill, SkillGroup } from "@/types";

export type SolarAccent = "accent" | "coral" | "amber" | "aqua";

export interface SolarSkill extends Skill {
  accent: SolarAccent;
  category: string;
  offset: number;
  orbit: number;
  radius: number;
  speed: number;
}

interface SolarSystemProps {
  className?: string;
  groups?: SkillGroup[];
}

interface SolarSystemFallbackProps {
  isLoading?: boolean;
  onPlanetSelect?: (name: string) => void;
  planets: SolarSkill[];
}

const SolarSystemCanvas = dynamic(
  () =>
    import("@/components/solar-system/SolarSystemCanvas").then(
      (module) => module.SolarSystemCanvas
    ),
  {
    loading: () => <SolarSystemShell isLoading planets={[]} />,
    ssr: false,
  }
);

const accentClasses: Record<SolarAccent, string> = {
  accent: "text-accent",
  amber: "text-amber",
  aqua: "text-aqua",
  coral: "text-coral",
};

const orbitRadii = [1.32, 2.05, 2.78] as const;
const orbitSpeeds = [0.34, -0.22, 0.15] as const;
const orbitAccent: SolarAccent[] = ["accent", "coral", "amber", "aqua"];

function getOrbit(groupIndex: number): number {
  if (groupIndex === 0) {
    return 0;
  }

  if (groupIndex <= 2) {
    return 1;
  }

  return 2;
}

function buildSolarSkills(groups: SkillGroup[]): SolarSkill[] {
  const source = groups.flatMap((group, groupIndex) =>
    group.skills
      .slice(0, groupIndex === 0 ? 3 : 2)
      .map((skill) => ({ group, groupIndex, skill }))
  );
  const selected = source.slice(0, 13);

  return selected.map(({ group, groupIndex, skill }, index) => {
    const orbit = getOrbit(groupIndex);
    const orbitSiblings = selected.filter(
      (item) => getOrbit(item.groupIndex) === orbit
    );
    const orbitPosition = selected
      .slice(0, index)
      .filter((item) => getOrbit(item.groupIndex) === orbit).length;
    const offset =
      (orbitPosition / Math.max(orbitSiblings.length, 1)) * Math.PI * 2 +
      groupIndex * 0.36;
    const accent = orbitAccent[(groupIndex + index) % orbitAccent.length];

    return {
      ...skill,
      accent: accent ?? "accent",
      category: group.category,
      offset,
      orbit,
      radius: orbitRadii[orbit] ?? orbitRadii[2],
      speed:
        (orbitSpeeds[orbit] ?? orbitSpeeds[2]) *
        (1 + ((index % 3) - 1) * 0.08),
    };
  });
}

function SolarSystemShell({
  isLoading = false,
  onPlanetSelect,
  planets,
}: SolarSystemFallbackProps) {
  const visiblePlanets = planets.slice(0, 10);

  return (
    <div className="glass-panel relative h-full min-h-[23rem] overflow-hidden p-4 sm:min-h-[28rem] sm:p-6">
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 h-[72%] w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/20"
      />
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 h-[54%] w-[54%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-coral/20"
      />
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 h-[36%] w-[36%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-amber/20"
      />

      <motion.div
        animate={isLoading ? undefined : { y: [0, -8, 0] }}
        className="absolute left-1/2 top-1/2 z-10 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/45 bg-surface/50 p-1.5 shadow-glow backdrop-blur-xl sm:h-36 sm:w-36"
        transition={{ duration: 5.2, ease: "easeInOut", repeat: Infinity }}
      >
        <div className="relative h-full w-full overflow-hidden rounded-full">
          <Image
            alt={`${profile.name} profile photo`}
            className="object-cover brightness-[0.86] contrast-[1.08]"
            fill
            sizes="144px"
            src={profile.photo}
          />
          <span className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_32%_18%,rgb(255_255_255/0.24),transparent_30%),linear-gradient(180deg,transparent_54%,rgb(var(--color-background)/0.56))]" />
        </div>
      </motion.div>

      {visiblePlanets.map((planet, index) => {
        const angle = (360 / Math.max(visiblePlanets.length, 1)) * index;
        const radius =
          index % 3 === 0 ? "min(34vw, 9.7rem)" : "min(39vw, 12rem)";

        return (
          <button
            aria-label={`${planet.name}, ${planet.level} percent`}
            className={cx(
              "group absolute left-1/2 top-1/2 z-20 grid h-12 w-12 place-items-center rounded-full border border-border/55 bg-surface/55 text-foreground shadow-inset backdrop-blur-lg transition-colors hover:border-accent focus-ring sm:h-14 sm:w-14",
              accentClasses[planet.accent]
            )}
            data-cursor="hover"
            key={`${planet.category}-${planet.name}`}
            onClick={() => onPlanetSelect?.(planet.name)}
            style={{
              transform: `translate(-50%, -50%) rotate(${angle}deg) translate(${radius}) rotate(-${angle}deg)`,
            }}
            type="button"
          >
            <SkillIcon className="h-5 w-5 sm:h-6 sm:w-6" icon={planet.icon} />
            <span className="pointer-events-none absolute left-1/2 top-[calc(100%+0.5rem)] z-30 min-w-max -translate-x-1/2 rounded-control border border-border/50 bg-background/85 px-2.5 py-1 text-[0.68rem] font-semibold text-foreground opacity-0 shadow-glow backdrop-blur transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
              {planet.name}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export function SolarSystem({
  className,
  groups = defaultSkillGroups,
}: SolarSystemProps) {
  const reducedMotion = useReducedMotion();
  const { lenis } = useLenis();
  const planets = useMemo(() => buildSolarSkills(groups), [groups]);
  const [useFallback, setUseFallback] = useState(true);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");

    function updateFallbackState() {
      setUseFallback(mediaQuery.matches || reducedMotion);
    }

    updateFallbackState();
    mediaQuery.addEventListener("change", updateFallbackState);

    return () => {
      mediaQuery.removeEventListener("change", updateFallbackState);
    };
  }, [reducedMotion]);

  function handlePlanetSelect(name: string) {
    window.dispatchEvent(
      new CustomEvent("skill-highlight", {
        detail: { name },
      })
    );

    if (lenis) {
      lenis.scrollTo("#skills", { offset: -84 });
      return;
    }

    document.querySelector("#skills")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div
      aria-label="Orbiting skills visualization"
      className={cx("relative mx-auto h-[28rem] w-full max-w-[42rem]", className)}
      role="img"
    >
      {useFallback ? (
        <SolarSystemShell
          onPlanetSelect={handlePlanetSelect}
          planets={planets}
        />
      ) : (
        <SolarSystemCanvas
          onPlanetSelect={handlePlanetSelect}
          planets={planets}
        />
      )}
    </div>
  );
}
