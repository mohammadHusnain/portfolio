"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useReducedMotion } from "@/lib/useReducedMotion";

const interactiveSelector = "a, button, [data-cursor='hover']";

export function CustomCursor() {
  const reducedMotion = useReducedMotion();
  const pointerX = useMotionValue(-100);
  const pointerY = useMotionValue(-100);
  const dotX = useSpring(pointerX, { damping: 30, stiffness: 500, mass: 0.2 });
  const dotY = useSpring(pointerY, { damping: 30, stiffness: 500, mass: 0.2 });
  const ringX = useSpring(pointerX, {
    damping: 28,
    stiffness: 220,
    mass: 0.45,
  });
  const ringY = useSpring(pointerY, {
    damping: 28,
    stiffness: 220,
    mass: 0.45,
  });
  const [isTouchDevice, setIsTouchDevice] = useState(true);
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(hover: none), (pointer: coarse)");

    function updateTouchState(event: MediaQueryList | MediaQueryListEvent) {
      setIsTouchDevice(event.matches);
    }

    updateTouchState(mediaQuery);
    mediaQuery.addEventListener("change", updateTouchState);

    return () => {
      mediaQuery.removeEventListener("change", updateTouchState);
    };
  }, []);

  useEffect(() => {
    if (reducedMotion || isTouchDevice) {
      return;
    }

    function handlePointerMove(event: PointerEvent) {
      pointerX.set(event.clientX);
      pointerY.set(event.clientY);
      setIsVisible(true);

      const target = event.target;
      setIsHovering(
        target instanceof Element &&
          Boolean(target.closest(interactiveSelector))
      );
    }

    function handlePointerLeave() {
      setIsVisible(false);
      setIsHovering(false);
    }

    window.addEventListener("pointermove", handlePointerMove);
    document.documentElement.addEventListener("mouseleave", handlePointerLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener(
        "mouseleave",
        handlePointerLeave
      );
    };
  }, [isTouchDevice, pointerX, pointerY, reducedMotion]);

  if (reducedMotion || isTouchDevice) {
    return null;
  }

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[88] h-56 w-56 rounded-full bg-[radial-gradient(circle,rgb(var(--color-accent)/0.18),rgb(var(--color-coral)/0.08)_38%,transparent_68%)] blur-xl mix-blend-screen"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: isVisible ? (isHovering ? 0.52 : 0.34) : 0,
          scale: isHovering ? 1.08 : 1,
        }}
        transition={{ duration: 0.18 }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[90] h-2 w-2 rounded-full bg-accent mix-blend-difference"
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{ opacity: isVisible ? 1 : 0 }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[89] h-10 w-10 rounded-full border border-accent mix-blend-difference"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: isVisible ? (isHovering ? 0.85 : 0.45) : 0,
          scale: isHovering ? 1.8 : 1,
        }}
        transition={{ duration: 0.16 }}
      />
    </>
  );
}
