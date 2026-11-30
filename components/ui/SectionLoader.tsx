"use client";

import { useEffect, useState } from "react";

interface SectionLoaderProps {
  label?: string;
}

export function SectionLoader({ label = "Loading" }: SectionLoaderProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame: number;
    let start: number | null = null;
    const duration = 1800;

    function tick(ts: number) {
      if (!start) start = ts;
      const elapsed = ts - start;
      const pct = Math.min(Math.round((elapsed / duration) * 92), 92);
      setProgress(pct);
      if (elapsed < duration) frame = requestAnimationFrame(tick);
    }

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="flex min-h-[320px] items-center justify-center py-16">
      <div className="flex flex-col items-center gap-4">
        <div className="relative h-12 w-12">
          <svg
            className="h-12 w-12 -rotate-90"
            viewBox="0 0 48 48"
            fill="none"
          >
            <circle
              cx="24"
              cy="24"
              r="20"
              stroke="rgb(232 220 200 / 0.1)"
              strokeWidth="3"
            />
            <circle
              cx="24"
              cy="24"
              r="20"
              stroke="rgb(232 220 200 / 0.5)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 20}`}
              strokeDashoffset={`${2 * Math.PI * 20 * (1 - progress / 100)}`}
              style={{ transition: "stroke-dashoffset 0.15s ease-out" }}
            />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-[0.6rem] font-bold tabular-nums text-beige/70">
            {progress}%
          </span>
        </div>
        <span className="text-[0.65rem] font-semibold uppercase tracking-widest text-beige/40">
          {label}
        </span>
      </div>
    </div>
  );
}
