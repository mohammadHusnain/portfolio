"use client";

import type { ReactNode } from "react";
import { SpaceJourneyBackground } from "@/components/space/SpaceJourneyBackground";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { GlobalScrollEffects } from "@/components/ui/GlobalScrollEffects";
import { PageTransition } from "@/components/ui/PageTransition";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { ReducedMotionProvider } from "@/lib/useReducedMotion";

interface ProvidersProps {
  children: ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  return (
    <ReducedMotionProvider>
      <SpaceJourneyBackground />
      <ScrollProgress />
      <GlobalScrollEffects />
      <CustomCursor />
      <PageTransition />
      {children}
    </ReducedMotionProvider>
  );
}
