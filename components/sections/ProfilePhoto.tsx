"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { profile } from "@/data/profile";
import { cx } from "@/lib/utils";

const fallbackPhoto = "/images/profile/headshot-fallback.svg";

interface ProfilePhotoProps {
  className?: string;
  imagePosition?: string;
  priority?: boolean;
  showGlow?: boolean;
}

const revealedClip = "inset(0% 0% 0% 0% round 12px)";
const concealedClip = "inset(8% 6% 12% 6% round 16px)";

export function ProfilePhoto({
  className,
  imagePosition = "center top",
  priority = false,
  showGlow = true,
}: ProfilePhotoProps) {
  const [imageSrc, setImageSrc] = useState(profile.photo);
  const [isHovered, setIsHovered] = useState(false);
  const [hasLoaded, setHasLoaded] = useState(false);
  const prefersReduced = useReducedMotion();

  const shouldAnimate = !prefersReduced;

  return (
    <div
      className={cx(
        "relative mx-auto aspect-[3/4] w-full max-w-[27rem]",
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="profile-orb group relative h-full w-full rounded-panel">
        {showGlow ? (
          <motion.div
            animate={
              shouldAnimate
                ? {
                    opacity: isHovered ? 0.5 : hasLoaded ? 0.7 : 0,
                    scale: isHovered ? 0.96 : 1,
                  }
                : { opacity: 0.7 }
            }
            className="absolute -inset-3 rounded-[1rem] bg-[conic-gradient(from_140deg,var(--profile-glow-a),var(--profile-glow-b),transparent,var(--profile-glow-a))] blur-lg"
            initial={shouldAnimate ? { opacity: 0 } : { opacity: 0.7 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
        ) : null}

        <motion.div
          animate={
            shouldAnimate
              ? {
                  clipPath: isHovered ? concealedClip : revealedClip,
                  scale: isHovered ? 0.97 : 1,
                  opacity: 1,
                }
              : { opacity: 1 }
          }
          className="relative h-full w-full overflow-hidden rounded-panel bg-surface/70 shadow-[0_22px_70px_rgba(0,0,0,0.26),inset_0_1px_0_rgba(255,255,255,0.12)]"
          initial={
            shouldAnimate
              ? { clipPath: concealedClip, scale: 0.92, opacity: 0 }
              : {}
          }
          transition={{
            clipPath: { duration: isHovered ? 0.5 : 1.2, ease: [0.22, 1, 0.36, 1] },
            scale: { duration: isHovered ? 0.5 : 1, ease: "easeOut" },
            opacity: { duration: 0.6, ease: "easeOut" },
          }}
        >
          <motion.div
            animate={
              shouldAnimate
                ? {
                    scale: isHovered ? 1.04 : hasLoaded ? 1 : 1.08,
                    y: isHovered ? "2%" : "0%",
                  }
                : {}
            }
            className="h-full w-full"
            initial={shouldAnimate ? { scale: 1.08, y: "3%" } : {}}
            transition={{
              scale: { duration: isHovered ? 0.5 : 1.4, ease: [0.22, 1, 0.36, 1] },
              y: { duration: isHovered ? 0.5 : 1.2, ease: "easeOut" },
            }}
          >
            <Image
              alt={`${profile.name} profile photo`}
              className="h-full w-full object-contain brightness-[0.9] contrast-[1.05] saturate-[1.02]"
              fill
              onError={() => setImageSrc(fallbackPhoto)}
              onLoad={() => setHasLoaded(true)}
              priority={priority}
              quality={85}
              sizes="(min-width: 1024px) 432px, (min-width: 640px) 60vw, 86vw"
              src={imageSrc}
              style={{ objectPosition: imagePosition }}
            />
          </motion.div>
          <motion.div
            animate={
              shouldAnimate
                ? { opacity: isHovered ? 0.6 : hasLoaded ? 1 : 0 }
                : { opacity: 1 }
            }
            className="pointer-events-none absolute inset-0 rounded-panel bg-[radial-gradient(circle_at_32%_18%,rgba(255,255,255,0.2),transparent_28%),linear-gradient(180deg,transparent_58%,rgb(var(--color-background)/0.42))]"
            initial={shouldAnimate ? { opacity: 0 } : {}}
            transition={{ duration: 0.5 }}
          />
        </motion.div>
      </div>
    </div>
  );
}
