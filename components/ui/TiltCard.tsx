"use client";

import type { PropsWithChildren } from "react";
import { motion } from "framer-motion";
import { useTilt } from "@/lib/motion";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { cx } from "@/lib/utils";

interface TiltCardProps {
  className?: string;
}

export function TiltCard({
  children,
  className,
}: PropsWithChildren<TiltCardProps>) {
  const reducedMotion = useReducedMotion();
  const tilt = useTilt<HTMLElement>(5);

  return (
    <motion.article
      className={cx(
        "depth-card balanced-card surface-panel min-w-0",
        className
      )}
      data-cursor="hover"
      {...tilt.bind}
      style={tilt.style}
      whileHover={reducedMotion ? undefined : { y: -3 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
    >
      {children}
    </motion.article>
  );
}
