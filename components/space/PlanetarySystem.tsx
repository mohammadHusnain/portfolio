"use client";

import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";
import { Bird, PaperPlane } from "@/components/space/CelestialDecor";
import { cx } from "@/lib/utils";

interface PlanetSpec {
  angle: number;
  background: string;
  duration: number;
  name: string;
  orbit: number;
  ring?: boolean;
  shadow: string;
  size: number;
}

const planets: PlanetSpec[] = [
  {
    angle: 24,
    background:
      "radial-gradient(circle at 34% 28%, #f8fafc, #a8a29e 44%, #44403c 100%)",
    duration: 18,
    name: "Mercury",
    orbit: 5.2,
    shadow: "0 0 16px rgba(168, 162, 158, 0.32)",
    size: 0.48,
  },
  {
    angle: 152,
    background:
      "radial-gradient(circle at 35% 28%, #fff7ed, #f59e0b 48%, #9a3412 100%)",
    duration: 24,
    name: "Venus",
    orbit: 7,
    shadow: "0 0 18px rgba(245, 158, 11, 0.32)",
    size: 0.68,
  },
  {
    angle: 292,
    background:
      "radial-gradient(circle at 31% 27%, #eff6ff, #38bdf8 33%, #22c55e 52%, #0f172a 100%)",
    duration: 31,
    name: "Earth",
    orbit: 8.9,
    shadow: "0 0 24px rgba(56, 189, 248, 0.42)",
    size: 0.78,
  },
  {
    angle: 68,
    background:
      "radial-gradient(circle at 32% 28%, #fed7aa, #f97316 46%, #7f1d1d 100%)",
    duration: 38,
    name: "Mars",
    orbit: 10.8,
    shadow: "0 0 22px rgba(249, 115, 22, 0.34)",
    size: 0.64,
  },
  {
    angle: 210,
    background:
      "linear-gradient(180deg, #fde68a 0 18%, #f59e0b 18% 34%, #fff7ed 34% 47%, #b45309 47% 68%, #78350f 68% 100%)",
    duration: 50,
    name: "Jupiter",
    orbit: 13.2,
    shadow: "0 0 26px rgba(251, 191, 36, 0.3)",
    size: 1.28,
  },
  {
    angle: 330,
    background:
      "radial-gradient(circle at 32% 28%, #fff7ed, #fbbf24 43%, #92400e 100%)",
    duration: 62,
    name: "Saturn",
    orbit: 15.7,
    ring: true,
    shadow: "0 0 30px rgba(251, 191, 36, 0.34)",
    size: 1.08,
  },
  {
    angle: 118,
    background:
      "radial-gradient(circle at 34% 28%, #ecfeff, #67e8f9 46%, #155e75 100%)",
    duration: 74,
    name: "Uranus",
    orbit: 18.2,
    shadow: "0 0 24px rgba(103, 232, 249, 0.32)",
    size: 0.92,
  },
  {
    angle: 256,
    background:
      "radial-gradient(circle at 32% 27%, #dbeafe, #3b82f6 48%, #1e1b4b 100%)",
    duration: 88,
    name: "Neptune",
    orbit: 20.8,
    shadow: "0 0 30px rgba(59, 130, 246, 0.42)",
    size: 0.98,
  },
];

interface PlanetarySystemProps {
  className?: string;
}

function orbitStyle(orbit: number): CSSProperties {
  return {
    height: `min(${orbit}rem, calc(100% - 1rem))`,
    width: `min(${orbit}rem, calc(100% - 1rem))`,
  };
}

function planetStyle(planet: PlanetSpec): CSSProperties {
  return {
    background: planet.background,
    boxShadow: planet.shadow,
    height: `${planet.size}rem`,
    transform: `translate(-50%, -50%) translateX(min(${planet.orbit / 2}rem, calc(50% - 0.5rem)))`,
    width: `${planet.size}rem`,
  };
}

function orbitRotatorStyle(planet: PlanetSpec): CSSProperties {
  return {
    "--start-angle": `${planet.angle}deg`,
    animationDuration: `${planet.duration}s`,
  } as CSSProperties;
}

export function PlanetarySystem({ className }: PlanetarySystemProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const panel = panelRef.current;

    if (!panel || typeof IntersectionObserver === "undefined") {
      setIsActive(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsActive(Boolean(entry?.isIntersecting)),
      { rootMargin: "200px 0px" }
    );

    observer.observe(panel);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      aria-label="Solar system illustration featuring Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, and Neptune."
      className={cx(
        "solar-system glass-panel glass-cool isolate min-h-[22rem] overflow-hidden p-4 sm:min-h-[31rem] sm:p-6",
        isActive && "is-active",
        className
      )}
      data-reveal-item
      ref={panelRef}
      role="img"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_42%,rgba(56,189,248,0.22),transparent_32%),radial-gradient(circle_at_22%_18%,rgba(251,191,36,0.13),transparent_28%),radial-gradient(circle_at_78%_74%,rgba(168,85,247,0.14),transparent_34%)]"
      />
      <PaperPlane
        className="z-0 text-cyan-100/50"
        opacity={0.24}
        position={{ left: "6%", top: "12%" }}
      />
      <PaperPlane
        className="celestial-hide-mobile z-0 text-amber/40 blur-[0.5px]"
        opacity={0.18}
        position={{ bottom: "18%", right: "5%" }}
      />
      <Bird
        className="z-0 text-cyan-100/60"
        opacity={0.3}
        position={{ right: "18%", top: "16%" }}
      />
      <Bird
        className="celestial-hide-mobile z-0 text-white/40 blur-[0.35px]"
        opacity={0.22}
        position={{ left: "16%", bottom: "21%" }}
      />

      <div className="relative z-10 mx-auto flex min-h-[17.5rem] max-w-[30rem] items-center justify-center sm:min-h-[25.5rem]">
        <div
          aria-hidden="true"
          className="absolute inset-4 rounded-full border border-white/5 bg-[radial-gradient(circle,rgba(255,255,255,0.04),transparent_58%)]"
        />
        <div aria-hidden="true" className="relative aspect-square w-full">
          <span
            className="orbit-core-glow pointer-events-none absolute left-1/2 top-1/2 z-10 h-20 w-20 rounded-full bg-[radial-gradient(circle,rgba(251,191,36,0.55),transparent_70%)] blur-md sm:h-28 sm:w-28"
          />
          <span
            className="orbit-core absolute left-1/2 top-1/2 z-20 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-amber/30 bg-[radial-gradient(circle_at_35%_30%,#fff7ed,#fbbf24_38%,#f97316_68%,#7c2d12_100%)] shadow-[0_0_30px_rgba(251,191,36,0.4)] sm:h-14 sm:w-14"
          />

          {planets.map((planet) => (
            <div className="absolute inset-0" key={planet.name}>
              <span
                className="absolute left-1/2 top-1/2 rounded-full border border-white/10"
                style={{
                  ...orbitStyle(planet.orbit),
                  transform: "translate(-50%, -50%)",
                }}
              />
              <span
                className="orbit-rotator"
                style={orbitRotatorStyle(planet)}
              >
                <span
                  className="absolute left-1/2 top-1/2 z-30 block rounded-full border border-white/15"
                  style={planetStyle(planet)}
                >
                  {planet.ring ? (
                    <span className="absolute left-1/2 top-1/2 h-[38%] w-[190%] -translate-x-1/2 -translate-y-1/2 -rotate-12 rounded-full border border-amber/55" />
                  ) : null}
                </span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
