"use client";

import Lenis from "lenis";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { useMotionValue } from "framer-motion";
import type { MotionValue } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SpaceJourneyBackground } from "@/components/space/SpaceJourneyBackground";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { GlobalScrollEffects } from "@/components/ui/GlobalScrollEffects";
import { PageTransition } from "@/components/ui/PageTransition";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import {
  ReducedMotionProvider,
  useReducedMotion,
} from "@/lib/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

interface ProvidersProps {
  children: ReactNode;
}

interface LenisContextValue {
  lenis: Lenis | null;
  scrollProgress: MotionValue<number>;
}

const LenisContext = createContext<LenisContextValue | null>(null);

export function useLenis() {
  const context = useContext(LenisContext);

  if (!context) {
    throw new Error("useLenis must be used inside Providers.");
  }

  return context;
}

function LenisProvider({ children }: ProvidersProps) {
  const reducedMotion = useReducedMotion();
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const scrollProgress = useMotionValue(0);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const previousScrollRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";

    const instance = new Lenis({
      anchors: true,
      autoRaf: false,
      duration: reducedMotion ? 0 : 1.1,
      gestureOrientation: "vertical",
      lerp: reducedMotion ? 1 : 0.08,
      smoothWheel: !reducedMotion,
      syncTouch: false,
      touchMultiplier: 1,
      wheelMultiplier: 1,
    });

    setLenis(instance);

    const handleScroll = () => {
      scrollProgress.set(instance.progress);
      ScrollTrigger.update();
    };

    const runLenis = (time: number) => {
      instance.raf(time * 1000);
    };

    instance.on("scroll", handleScroll);
    gsap.ticker.add(runLenis);
    gsap.ticker.lagSmoothing(0);

    return () => {
      instance.off("scroll", handleScroll);
      gsap.ticker.remove(runLenis);
      instance.destroy();
      setLenis(null);
      window.history.scrollRestoration = previousScrollRestoration;
    };
  }, [reducedMotion, scrollProgress]);

  const value = useMemo<LenisContextValue>(
    () => ({
      lenis,
      scrollProgress,
    }),
    [lenis, scrollProgress]
  );

  return (
    <LenisContext.Provider value={value}>{children}</LenisContext.Provider>
  );
}

export function Providers({ children }: ProvidersProps) {
  return (
    <ReducedMotionProvider>
      <LenisProvider>
        <SpaceJourneyBackground />
        <ScrollProgress />
        <GlobalScrollEffects />
        <CustomCursor />
        <PageTransition />
        {children}
      </LenisProvider>
    </ReducedMotionProvider>
  );
}
