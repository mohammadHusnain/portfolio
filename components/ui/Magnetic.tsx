"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { useMagnetic } from "@/lib/motion";

interface MagneticProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

export function Magnetic({
  children,
  className,
  strength = 18,
}: MagneticProps) {
  const magnetic = useMagnetic<HTMLDivElement>(strength);

  return (
    <motion.div
      className={className}
      {...magnetic.bind}
      style={magnetic.style}
    >
      {children}
    </motion.div>
  );
}
