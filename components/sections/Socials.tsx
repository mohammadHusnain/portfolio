"use client";

import type { ComponentType } from "react";
import { FaLinkedin } from "react-icons/fa6";
import { SiGithub } from "react-icons/si";
import { RingedPlanet, SpherePlanet } from "@/components/space/CelestialDecor";
import { Magnetic } from "@/components/ui/Magnetic";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { profile } from "@/data/profile";
import { useScrollReveal } from "@/lib/motion";
import type { SocialPlatform } from "@/types";

type IconProps = {
  "aria-hidden"?: boolean;
  className?: string;
};

const socialIcons: Record<SocialPlatform, ComponentType<IconProps>> = {
  github: SiGithub,
  linkedin: FaLinkedin,
};

export function Socials() {
  const sectionRef = useScrollReveal<HTMLElement>();

  return (
    <section
      className="section-pad scroll-mt-18"
      data-section="socials"
      id="socials"
      ref={sectionRef}
    >
      <div className="celestial-layer">
        <RingedPlanet
          className="celestial-hide-mobile"
          opacity={0.42}
          position={{ left: "-6rem", top: "8%" }}
          size={220}
          tilt={18}
        />
        <SpherePlanet
          className="celestial-hide-mobile"
          opacity={0.34}
          position={{ right: "-2.75rem", bottom: "10%" }}
          size={122}
        />
      </div>

      <div className="portfolio-container relative z-10">
        <div className="max-w-3xl" data-reveal-item>
          <p className="section-kicker">SOCIALS</p>
          <SplitHeading
            accent="Links"
            accentStyle="gradient-amber-white"
            lead="Social"
          />
        </div>

        <div
          className="mx-auto mt-10 flex max-w-3xl flex-col overflow-hidden rounded-[1.5rem] border border-white/45 bg-white/20 shadow-[0_24px_80px_rgba(120,53,15,0.16)] backdrop-blur sm:mt-12 sm:flex-row sm:rounded-full"
          data-reveal-item
        >
          {profile.socials.map((social, index) => {
            const Icon = socialIcons[social.platform];

            return (
              <Magnetic
                className="min-w-0 flex-1"
                key={social.platform}
                strength={10}
              >
                <a
                  aria-label={social.label}
                  className="group relative flex min-h-20 w-full items-center justify-center gap-3 border-white/35 bg-white/55 px-4 py-5 text-[#071528] transition-[background-color,transform,box-shadow] hover:z-10 hover:scale-[1.015] hover:bg-white/75 hover:shadow-[0_0_48px_rgba(251,191,36,0.22)] focus-ring sm:min-h-28 sm:gap-4 sm:px-8 sm:py-6"
                  data-cursor="hover"
                  href={social.href}
                  rel="noreferrer"
                  target="_blank"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#071528] text-white shadow-[0_18px_48px_rgba(7,21,40,0.22)] transition-transform duration-300 group-hover:scale-105 sm:h-14 sm:w-14">
                    <Icon
                      aria-hidden={true}
                      className="h-6 w-6 sm:h-7 sm:w-7"
                    />
                  </span>
                  <span className="min-w-0 break-words font-display text-h4 font-bold uppercase">
                    {social.label}
                  </span>
                  {index < profile.socials.length - 1 ? (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 right-0 h-px bg-[#071528]/10 sm:bottom-auto sm:left-auto sm:right-0 sm:top-1/2 sm:h-12 sm:w-px sm:-translate-y-1/2"
                    />
                  ) : null}
                </a>
              </Magnetic>
            );
          })}
        </div>
      </div>
    </section>
  );
}
