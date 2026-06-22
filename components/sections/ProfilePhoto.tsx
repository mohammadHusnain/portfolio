"use client";

import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import Image from "next/image";
import type { PointerEvent } from "react";
import { useRef, useState } from "react";
import { profile } from "@/data/profile";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { cx } from "@/lib/utils";

const fallbackPhoto = "/images/profile/headshot-fallback.svg";

interface ProfilePhotoProps {
  className?: string;
  imagePosition?: string;
  priority?: boolean;
  showGlow?: boolean;
}

export function ProfilePhoto({
  className,
  imagePosition = "center top",
  priority = false,
  showGlow = true,
}: ProfilePhotoProps) {
  const reducedMotion = useReducedMotion();
  const [imageSrc, setImageSrc] = useState(profile.photo);
  const targetRef = useRef<HTMLDivElement>(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, {
    damping: 24,
    stiffness: 180,
    mass: 0.4,
  });
  const smoothY = useSpring(pointerY, {
    damping: 24,
    stiffness: 180,
    mass: 0.4,
  });
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [9, -9]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const imageX = useTransform(smoothX, [-0.5, 0.5], [-12, 12]);
  const imageY = useTransform(smoothY, [-0.5, 0.5], [-12, 12]);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    reducedMotion ? [0, 0] : [-18, 18]
  );

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (reducedMotion) {
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - bounds.left) / bounds.width - 0.5);
    pointerY.set((event.clientY - bounds.top) / bounds.height - 0.5);
  }

  function handlePointerLeave() {
    pointerX.set(0);
    pointerY.set(0);
  }

  return (
    <motion.div
      className={cx(
        "relative mx-auto aspect-square w-full max-w-[27rem]",
        className
      )}
      ref={targetRef}
      style={{ y }}
    >
      <motion.div
        animate={reducedMotion ? undefined : { y: [0, -10, 0] }}
        className="absolute inset-0 rounded-panel"
        transition={{
          duration: 5.4,
          ease: "easeInOut",
          repeat: Infinity,
        }}
      >
        <motion.div
          className="profile-orb group relative h-full w-full rounded-panel"
          data-cursor="hover"
          onPointerLeave={handlePointerLeave}
          onPointerMove={handlePointerMove}
          style={{
            rotateX: reducedMotion ? 0 : rotateX,
            rotateY: reducedMotion ? 0 : rotateY,
            transformStyle: "preserve-3d",
          }}
        >
          {showGlow ? (
            <div className="absolute -inset-3 rounded-[1rem] bg-[conic-gradient(from_140deg,var(--profile-glow-a),var(--profile-glow-b),transparent,var(--profile-glow-a))] opacity-70 blur-xl transition-opacity duration-700 group-hover:opacity-95" />
          ) : null}
          <div className="relative h-full w-full overflow-hidden rounded-panel bg-surface/70 shadow-[0_22px_70px_rgba(0,0,0,0.26),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-2xl">
            <motion.div
              className="absolute inset-0"
              style={{
                x: reducedMotion ? 0 : imageX,
                y: reducedMotion ? 0 : imageY,
              }}
            >
              <Image
                alt={`${profile.name} profile photo`}
                className="h-full w-full object-cover brightness-[0.9] contrast-[1.05] saturate-[1.02]"
                fill
                onError={() => setImageSrc(fallbackPhoto)}
                priority={priority}
                quality={100}
                style={{ objectPosition: imagePosition }}
                sizes={
                  priority
                    ? "(min-width: 1024px) 432px, (min-width: 640px) 60vw, 86vw"
                    : "(min-width: 1024px) 432px, (min-width: 640px) 60vw, 86vw"
                }
                src={imageSrc}
              />
            </motion.div>
            <div className="pointer-events-none absolute inset-0 rounded-panel bg-[radial-gradient(circle_at_32%_18%,rgba(255,255,255,0.2),transparent_28%),linear-gradient(180deg,transparent_58%,rgb(var(--color-background)/0.42))]" />
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
