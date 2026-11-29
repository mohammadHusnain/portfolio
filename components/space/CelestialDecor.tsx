import type { CSSProperties } from "react";
import { cx } from "@/lib/utils";

interface CelestialProps {
  className?: string;
  position?: CSSProperties;
}

export function Starfield({ className }: CelestialProps) {
  return <div aria-hidden="true" className={cx("starfield", className)} />;
}

export function CrescentMoon({ className, position }: CelestialProps) {
  return (
    <div
      aria-hidden="true"
      className={cx("crescent-moon", className)}
      style={position}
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
    </div>
  );
}
