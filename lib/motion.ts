"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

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
