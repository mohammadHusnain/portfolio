"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";
import { useReducedMotion } from "@/lib/useReducedMotion";

export function PageTransition() {
  const pathname = usePathname();
  const reducedMotion = useReducedMotion();
  const [isVisible, setIsVisible] = useState(false);
  const isFirstRender = useRef(true);
  const initials = profile.name
    .split(" ")
    .map((part) => part.at(0))
    .filter(Boolean)
    .slice(0, 2)
    .join("");

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (reducedMotion) {
      setIsVisible(false);
      return;
    }

    setIsVisible(true);
    const timeoutId = window.setTimeout(() => {
      setIsVisible(false);
    }, 620);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [pathname, reducedMotion]);

  return (
    <AnimatePresence mode="wait">
      {isVisible ? (
        <motion.div
          aria-hidden="true"
          animate={{ opacity: 1 }}
          className="pointer-events-none fixed inset-0 z-[80] grid place-items-center bg-background/92 backdrop-blur-xl"
          exit={{ opacity: 0 }}
          initial={{ opacity: 0 }}
          key={pathname}
          transition={{
            duration: 0.2,
            ease: "easeOut",
          }}
        >
          <motion.div
            animate={{ scale: [0.96, 1.04, 1] }}
            className="glass-panel grid h-16 w-16 place-items-center rounded-full border-accent/45 font-display text-h4 font-semibold text-accent shadow-glow"
            transition={{ duration: 0.48, ease: "easeOut" }}
          >
            {initials}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
