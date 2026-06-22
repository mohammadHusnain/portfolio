"use client";

import type { ReactNode } from "react";
import { useScrollReveal } from "@/lib/motion";
import { cx } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  className?: string;
  itemSelector?: string;
  start?: string;
  stagger?: number;
}

export function Reveal({
  children,
  className,
  itemSelector = "[data-reveal-item]",
  start = "top 80%",
  stagger = 0.08,
}: RevealProps) {
  const scopeRef = useScrollReveal<HTMLDivElement>({
    itemSelector,
    stagger,
    start,
  });

  return (
    <div className={cx(className)} ref={scopeRef}>
      {children}
    </div>
  );
}
