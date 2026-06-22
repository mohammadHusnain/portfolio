"use client";

import { motion } from "framer-motion";
import { useLenis } from "@/app/providers";

export function ScrollProgress() {
  const { scrollProgress } = useLenis();

  return (
    <motion.div
      aria-hidden="true"
      className="fixed left-0 top-0 z-[70] h-1 w-full origin-left bg-accent shadow-glow"
      style={{ scaleX: scrollProgress }}
    />
  );
}
