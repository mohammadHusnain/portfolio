"use client";

import Image from "next/image";
import { useState } from "react";
import { profile } from "@/data/profile";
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
  const [imageSrc, setImageSrc] = useState(profile.photo);

  return (
    <div
      className={cx(
        "relative mx-auto aspect-square w-full max-w-[27rem]",
        className
      )}
    >
      <div className="profile-orb group relative h-full w-full rounded-panel">
        {showGlow ? (
          <div className="absolute -inset-3 rounded-[1rem] bg-[conic-gradient(from_140deg,var(--profile-glow-a),var(--profile-glow-b),transparent,var(--profile-glow-a))] opacity-70 blur-xl transition-opacity duration-700 group-hover:opacity-95" />
        ) : null}
        <div className="relative h-full w-full overflow-hidden rounded-panel bg-surface/70 shadow-[0_22px_70px_rgba(0,0,0,0.26),inset_0_1px_0_rgba(255,255,255,0.12)]">
          <Image
            alt={`${profile.name} profile photo`}
            className="h-full w-full object-cover brightness-[0.9] contrast-[1.05] saturate-[1.02]"
            fill
            onError={() => setImageSrc(fallbackPhoto)}
            priority={priority}
            quality={85}
            style={{ objectPosition: imagePosition }}
            sizes="(min-width: 1024px) 432px, (min-width: 640px) 60vw, 86vw"
            src={imageSrc}
          />
          <div className="pointer-events-none absolute inset-0 rounded-panel bg-[radial-gradient(circle_at_32%_18%,rgba(255,255,255,0.2),transparent_28%),linear-gradient(180deg,transparent_58%,rgb(var(--color-background)/0.42))]" />
        </div>
      </div>
    </div>
  );
}
