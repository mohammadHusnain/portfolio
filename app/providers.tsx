"use client";

import type { ReactNode } from "react";
import { SpaceJourneyBackground } from "@/components/space/SpaceJourneyBackground";
import { GlobalScrollEffects } from "@/components/ui/GlobalScrollEffects";
import { ReducedMotionProvider } from "@/lib/useReducedMotion";

interface ProvidersProps {
  children: ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  return (
    <ReducedMotionProvider>
      <SpaceJourneyBackground />
      <GlobalScrollEffects />
      {children}
    </ReducedMotionProvider>
  );
}
