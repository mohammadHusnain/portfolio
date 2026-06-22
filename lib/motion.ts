"use client";

import type { PointerEvent } from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import {
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import type { MotionStyle } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/lib/useReducedMotion";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface UseScrollRevealOptions {
  itemSelector?: string;
  stagger?: number;
  start?: string;
}

function useHoverCapable() {
  const [isHoverCapable, setIsHoverCapable] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(hover: hover) and (pointer: fine)");

    function update(event: MediaQueryList | MediaQueryListEvent) {
      setIsHoverCapable(event.matches);
    }

    update(mediaQuery);
    mediaQuery.addEventListener("change", update);

    return () => {
      mediaQuery.removeEventListener("change", update);
    };
  }, []);

  return isHoverCapable;
}

export function useScrollReveal<T extends HTMLElement = HTMLDivElement>({
  itemSelector = "[data-reveal-item]",
  stagger = 0.08,
  start = "top 80%",
}: UseScrollRevealOptions = {}) {
  const scopeRef = useRef<T>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const scope = scopeRef.current;

      if (!scope || reducedMotion) {
        return;
      }

      const items = gsap.utils.toArray<HTMLElement>(
        scope.querySelectorAll(itemSelector)
      );

      if (items.length === 0) {
        return;
      }

      gsap.fromTo(
        items,
        {
          opacity: 0,
          y: 24,
        },
        {
          duration: 0.68,
          ease: "power3.out",
          opacity: 1,
          scrollTrigger: {
            start,
            toggleActions: "play none none reverse",
            trigger: scope,
          },
          stagger,
          y: 0,
        }
      );
    },
    { dependencies: [itemSelector, reducedMotion, stagger, start], scope: scopeRef }
  );

  return scopeRef;
}

export function useMagnetic<T extends HTMLElement = HTMLElement>(
  strength = 8
) {
  const reducedMotion = useReducedMotion();
  const isHoverCapable = useHoverCapable();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const scale = useMotionValue(1);
  const springX = useSpring(x, { damping: 18, stiffness: 220, mass: 0.35 });
  const springY = useSpring(y, { damping: 18, stiffness: 220, mass: 0.35 });
  const springScale = useSpring(scale, {
    damping: 20,
    stiffness: 260,
    mass: 0.28,
  });

  const bind = useMemo(
    () => ({
      onPointerDown() {
        if (!reducedMotion && isHoverCapable) {
          scale.set(1.03);
        }
      },
      onPointerLeave() {
        x.set(0);
        y.set(0);
        scale.set(1);
      },
      onPointerMove(event: PointerEvent<T>) {
        if (reducedMotion || !isHoverCapable) {
          return;
        }

        const bounds = event.currentTarget.getBoundingClientRect();
        const distanceX = event.clientX - (bounds.left + bounds.width / 2);
        const distanceY = event.clientY - (bounds.top + bounds.height / 2);

        x.set((distanceX / bounds.width) * strength);
        y.set((distanceY / bounds.height) * strength);
      },
      onPointerUp() {
        scale.set(1);
      },
    }),
    [isHoverCapable, reducedMotion, scale, strength, x, y]
  );

  return {
    bind,
    style: { scale: springScale, x: springX, y: springY },
  };
}

export function useTilt<T extends HTMLElement = HTMLElement>(maxTilt = 6) {
  const reducedMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, {
    damping: 22,
    mass: 0.45,
    stiffness: 180,
  });
  const smoothY = useSpring(pointerY, {
    damping: 22,
    mass: 0.45,
    stiffness: 180,
  });
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-maxTilt, maxTilt]);

  const bind = useMemo(
    () => ({
      onPointerLeave() {
        pointerX.set(0);
        pointerY.set(0);
      },
      onPointerMove(event: PointerEvent<T>) {
        if (reducedMotion) {
          return;
        }

        const bounds = event.currentTarget.getBoundingClientRect();
        pointerX.set((event.clientX - bounds.left) / bounds.width - 0.5);
        pointerY.set((event.clientY - bounds.top) / bounds.height - 0.5);
      },
    }),
    [pointerX, pointerY, reducedMotion]
  );

  return {
    bind,
    style: {
      rotateX: reducedMotion ? 0 : rotateX,
      rotateY: reducedMotion ? 0 : rotateY,
      transformStyle: "preserve-3d" as const,
    } as MotionStyle,
  };
}

export function useRotatingWord(words: string[], intervalMs = 2500) {
  const reducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const wordsKey = words.join("\u0001");

  useEffect(() => {
    setActiveIndex(0);
  }, [wordsKey]);

  useEffect(() => {
    if (reducedMotion || words.length < 2) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % words.length);
    }, intervalMs);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [intervalMs, reducedMotion, words.length, wordsKey]);

  return {
    activeIndex,
    activeWord: words[activeIndex] ?? "",
  };
}

export function useCountUp(target: number, durationMs = 1200) {
  const reducedMotion = useReducedMotion();
  const [value, setValue] = useState(reducedMotion ? target : 0);

  useEffect(() => {
    if (reducedMotion) {
      setValue(target);
      return;
    }

    let frameId = 0;
    const startedAt = performance.now();

    function tick(now: number) {
      const elapsed = now - startedAt;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      setValue(Math.round(target * eased));

      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick);
      }
    }

    frameId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, [durationMs, reducedMotion, target]);

  return value;
}
