"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Download, Eye } from "lucide-react";
import {
  Bird,
  CrescentMoon,
  PaperPlane,
  RingedPlanet,
  SpherePlanet,
  Starfield,
} from "@/components/space/CelestialDecor";
import { ProfilePhoto } from "@/components/sections/ProfilePhoto";
import { Magnetic } from "@/components/ui/Magnetic";
import { profile } from "@/data/profile";
import { useRotatingWord } from "@/lib/motion";

function getLeadSummary(summary: string): string {
  const lead = summary.split(". ").at(0);

  if (!lead) {
    return summary;
  }

  return lead.endsWith(".") ? lead : `${lead}.`;
}

const heroRoles = ["MERN", "AI Integrations", "Scalable Web Apps", "SaaS Services"];

function RotatingTagline({ phrases }: { phrases: string[] }) {
  const { activeWord } = useRotatingWord(phrases, 2500);

  return (
    <p className="relative inline-flex min-h-11 flex-wrap items-center justify-center gap-3 overflow-hidden px-10 text-body">
      <span className="relative inline-flex min-h-10 min-w-[12rem] items-center justify-center overflow-hidden sm:min-w-[17rem]">
        <AnimatePresence mode="wait">
          <motion.span
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-[linear-gradient(90deg,#fbbf24,#fb923c,#fef3c7)] bg-clip-text font-display text-h4 font-bold text-transparent drop-shadow-[0_0_18px_rgba(251,191,36,0.35)]"
            exit={{ opacity: 0, y: -22 }}
            initial={{ opacity: 0, y: 22 }}
            key={activeWord}
            transition={{ duration: 0.36, ease: "easeOut" }}
          >
            <span aria-hidden="true">✦</span>
            {activeWord}
          </motion.span>
        </AnimatePresence>
      </span>
      <PaperPlane
        className="hidden sm:block"
        opacity={0.34}
        position={{ right: "-2.5rem", top: "-1.45rem" }}
      />
    </p>
  );
}

export function Hero() {
  return (
    <section
      className="relative min-h-[calc(100svh-5rem)] scroll-mt-18 overflow-hidden px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
      data-section="hero"
      id="hero"
    >
      <div className="celestial-layer">
        <Starfield />
        <div
          aria-hidden="true"
          className="absolute left-[10%] top-[18%] h-52 w-52 rounded-full bg-cyan-300/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-[12%] right-[18%] h-72 w-72 rounded-full bg-amber/10 blur-3xl"
        />
        <CrescentMoon position={{ right: "8vw", top: "5rem" }} />
        <RingedPlanet
          opacity={0.34}
          position={{ right: "-7.5rem", bottom: "9%" }}
          size={230}
          tilt={-16}
        />
        <SpherePlanet
          className="celestial-hide-mobile"
          opacity={0.42}
          position={{ bottom: "11%", left: "-2.5rem" }}
          size={118}
        />
        <Bird position={{ right: "22vw", top: "12rem" }} />
        <Bird
          className="celestial-hide-mobile blur-[0.4px]"
          opacity={0.24}
          position={{ left: "15vw", top: "22rem" }}
        />
        <PaperPlane
          className="celestial-hide-mobile blur-[0.5px]"
          opacity={0.18}
          position={{ left: "4vw", top: "38%" }}
        />
        <PaperPlane
          className="celestial-hide-mobile"
          opacity={0.22}
          position={{ right: "28vw", bottom: "18%" }}
        />
      </div>

      <div className="portfolio-container relative z-10 grid min-h-[calc(100svh-9rem)] items-center gap-12 pt-8 lg:grid-cols-[minmax(0,0.96fr)_minmax(300px,0.72fr)] lg:gap-12">
        <div className="mx-auto max-w-5xl text-center">
          <p className="mx-auto font-display text-h4 font-bold uppercase text-foreground/90">
            FULL STACK ENGINEER
          </p>
          <h1 className="mt-4 font-display text-[clamp(2.8rem,8vw,7.25rem)] font-bold uppercase leading-[0.92] text-foreground">
            {profile.name.split(" ").map((namePart) => (
              <span className="block" key={namePart}>
                {namePart}
              </span>
            ))}
          </h1>
          <div className="mt-6 flex justify-center text-body text-muted">
            <RotatingTagline phrases={heroRoles} />
          </div>
          <p className="mx-auto mt-6 max-w-3xl text-body text-muted">
            {getLeadSummary(profile.summary)}
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Magnetic className="w-full sm:w-fit" strength={10}>
              <a
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white bg-white px-6 py-3 text-small font-bold uppercase text-[#071528] shadow-[0_18px_48px_rgba(255,255,255,0.2)] transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[0_22px_60px_rgba(255,255,255,0.28)] focus-ring sm:w-fit"
                data-cursor="hover"
                href="/resume.pdf"
                target="_blank"
              >
                <Eye aria-hidden="true" className="h-4 w-4" />
                View CV
              </a>
            </Magnetic>
            <Magnetic className="w-full sm:w-fit" strength={10}>
              <a
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/45 bg-white/10 px-6 py-3 text-small font-bold uppercase text-foreground shadow-inset backdrop-blur transition-[border-color,background-color,transform] hover:-translate-y-0.5 hover:border-amber/70 hover:bg-white/20 focus-ring sm:w-fit"
                data-cursor="hover"
                download
                href="/resume.pdf"
              >
                <Download aria-hidden="true" className="h-4 w-4" />
                Download CV
              </a>
            </Magnetic>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[27rem] lg:max-w-[29rem]">
          <div className="absolute -inset-x-8 -inset-y-10 rounded-[2rem] bg-[radial-gradient(circle_at_50%_20%,rgba(255,255,255,0.14),transparent_36%),radial-gradient(circle_at_55%_70%,rgba(251,191,36,0.14),transparent_42%)] blur-2xl" />
          <div className="glass-panel glass-cool relative overflow-visible rounded-panel p-5">
            <ProfilePhoto
              className="max-w-[23rem]"
              imagePosition="center top"
              priority
              showGlow
            />
          </div>
        </div>
      </div>
    </section>
  );
}
