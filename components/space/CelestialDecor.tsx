"use client";

import type { CSSProperties } from "react";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { cx } from "@/lib/utils";

interface CelestialProps {
  className?: string;
  opacity?: number;
  position?: CSSProperties;
}

interface PlanetProps extends CelestialProps {
  duration?: number;
  size?: number | string;
  tilt?: number;
}

function sizeValue(size: number | string) {
  return typeof size === "number" ? `${size}px` : size;
}

export function Starfield({ className }: CelestialProps) {
  return <div aria-hidden="true" className={cx("starfield", className)} />;
}

export function CrescentMoon({ className, position }: CelestialProps) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      animate={reducedMotion ? undefined : { rotate: [0, 1.4, 0], y: [0, -6, 0] }}
      className={cx("crescent-moon", className)}
      style={position}
      transition={{ duration: 8, ease: "easeInOut", repeat: Infinity }}
    >
      <svg className="crescent-moon__svg" viewBox="0 0 120 120">
        <defs>
          <filter id="moon-glow">
            <feGaussianBlur stdDeviation="3" />
          </filter>
          <mask id="moon-mask">
            <rect fill="white" height="120" width="120" />
            <circle cx="73" cy="45" fill="black" r="38" />
          </mask>
        </defs>
        <circle
          cx="52"
          cy="52"
          fill="rgba(255,255,245,0.9)"
          filter="url(#moon-glow)"
          mask="url(#moon-mask)"
          r="39"
        />
        <circle
          cx="52"
          cy="52"
          fill="rgba(255,255,245,0.94)"
          mask="url(#moon-mask)"
          r="35"
        />
        <path
          className="crescent-moon__bird"
          d="M84 82c6-5 12-5 18 0M102 82c5-4 10-4 15 0"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="3.2"
        />
      </svg>
    </motion.div>
  );
}

export function Sun({ className, position }: CelestialProps) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      animate={reducedMotion ? undefined : { scale: [1, 1.035, 1] }}
      className={cx("celestial-sun", className)}
      style={position}
      transition={{ duration: 6, ease: "easeInOut", repeat: Infinity }}
    >
      <span className="celestial-sun__bloom celestial-sun__bloom--wide" />
      <span className="celestial-sun__bloom celestial-sun__bloom--hot" />
      <span className="celestial-sun__core" />
    </motion.div>
  );
}

export function RingedPlanet({
  className,
  duration = 30,
  opacity = 0.7,
  position,
  size = 180,
  tilt = -14,
}: PlanetProps) {
  const reducedMotion = useReducedMotion();
  const style = {
    "--planet-size": sizeValue(size),
    "--planet-tilt": `${tilt}deg`,
    opacity,
    ...position,
  } as CSSProperties;

  return (
    <motion.div
      aria-hidden="true"
      animate={
        reducedMotion
          ? undefined
          : { rotate: [0, 4, 0], y: [0, -10, 0] }
      }
      className={cx("celestial-planet celestial-planet--ringed", className)}
      style={style}
      transition={{ duration, ease: "easeInOut", repeat: Infinity }}
    >
      <span className="celestial-planet__ring celestial-planet__ring--back" />
      <span className="celestial-planet__body" />
      <span className="celestial-planet__ring celestial-planet__ring--front" />
    </motion.div>
  );
}

export function SpherePlanet({
  className,
  duration = 24,
  opacity = 0.56,
  position,
  size = 112,
}: PlanetProps) {
  const reducedMotion = useReducedMotion();
  const style = {
    "--planet-size": sizeValue(size),
    opacity,
    ...position,
  } as CSSProperties;

  return (
    <motion.span
      aria-hidden="true"
      animate={
        reducedMotion
          ? undefined
          : { rotate: [0, -6, 0], y: [0, 8, 0] }
      }
      className={cx("celestial-sphere", className)}
      style={style}
      transition={{ duration, ease: "easeInOut", repeat: Infinity }}
    />
  );
}

export function PaperPlane({ className, opacity = 0.38, position }: CelestialProps) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      animate={
        reducedMotion
          ? undefined
          : { rotate: [-8, 4, -8], x: [0, 24, 0], y: [0, -18, 0] }
      }
      className={cx("paper-plane", className)}
      style={{ opacity, ...position }}
      transition={{ duration: 18, ease: "easeInOut", repeat: Infinity }}
    >
      <svg className="paper-plane__path" viewBox="0 0 180 52">
        <path d="M2 40C52 6 107 6 178 28" />
      </svg>
      <svg className="paper-plane__shape" viewBox="0 0 36 36">
        <path d="M32 4 4 17.2l10.5 4.1L19 32l3.6-8.2L32 4Z" />
        <path d="m14.5 21.3 6.2-5.8" />
      </svg>
    </motion.div>
  );
}

export function Bird({ className, opacity = 0.44, position }: CelestialProps) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.svg
      aria-hidden="true"
      animate={
        reducedMotion
          ? undefined
          : { rotate: [-3, 3, -3], scale: [1, 1.08, 1], y: [0, -3, 0] }
      }
      className={cx("ambient-bird", className)}
      style={{ opacity, ...position }}
      transition={{ duration: 2.6, ease: "easeInOut", repeat: Infinity }}
      viewBox="0 0 48 20"
    >
      <path d="M2 15c8-9 15-9 22 0 7-9 14-9 22 0" />
    </motion.svg>
  );
}
