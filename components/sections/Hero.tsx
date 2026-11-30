"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Download, Eye } from "lucide-react";
import { CrescentMoon, Starfield } from "@/components/space/CelestialDecor";
import { ProfilePhoto } from "@/components/sections/ProfilePhoto";
import { profile } from "@/data/profile";
import { useRotatingWord } from "@/lib/motion";

function getLeadSummary(summary: string): string {
  const lead = summary.split(". ").at(0);

  if (!lead) {
    return summary;
  }

  return lead.endsWith(".") ? lead : `${lead}.`;
}

const heroRoles = [
  "Product Architecture",
  "Full-Stack Engineering",
  "Cloud-Native Systems",
  "AI Integration",
];

function RotatingTagline({ phrases }: { phrases: string[] }) {
  const { activeWord } = useRotatingWord(phrases, 2500);

  return (
    <div className="relative inline-flex min-h-10 w-full flex-wrap items-center justify-center gap-2 overflow-hidden px-3 text-center text-small sm:min-h-11 sm:w-auto sm:gap-3 sm:px-10 sm:text-body">
      <span className="relative inline-flex min-h-10 w-full min-w-0 items-center justify-center overflow-hidden sm:w-auto sm:min-w-[17rem]">
        <AnimatePresence mode="wait">
          <motion.span
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex max-w-full flex-wrap items-center justify-center gap-2 bg-[linear-gradient(90deg,#E8DCC8,#701F35,#E8DCC8)] bg-clip-text font-display text-[clamp(1.05rem,5vw,1.7rem)] font-bold text-transparent drop-shadow-[0_0_18px_rgba(232,220,200,0.35)]"
            exit={{ opacity: 0, y: -22 }}
            initial={{ opacity: 1, y: 0 }}
            key={activeWord}
            transition={{ duration: 0.36, ease: "easeOut" }}
          >
            <span aria-hidden="true">✦</span>
            {activeWord}
          </motion.span>
        </AnimatePresence>
      </span>
    </div>
  );
}

export function Hero() {
  return (
    <section
      className="relative scroll-mt-18 overflow-hidden px-4 py-10 sm:min-h-[calc(100svh-5rem)] sm:px-6 sm:py-16 lg:px-8"
      data-section="hero"
      id="hero"
    >
      <div className="celestial-layer">
        <Starfield />
        <CrescentMoon position={{ right: "8vw", top: "5rem" }} />
      </div>

      <div className="portfolio-container relative z-10 grid items-center gap-8 pt-5 sm:gap-10 sm:pt-8 lg:min-h-[calc(100svh-9rem)] lg:grid-cols-[minmax(0,0.96fr)_minmax(300px,0.72fr)] lg:gap-12">
        <div className="mx-auto max-w-5xl text-center">
          <p className="mx-auto font-serif text-[clamp(1rem,5vw,1.35rem)] font-bold italic uppercase text-foreground/90 sm:text-h4">
            PRODUCT ENGINEER
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.35rem,13vw,4.7rem)] font-bold uppercase leading-[0.94] text-foreground sm:mt-4 sm:text-[clamp(3.6rem,10vw,7.25rem)] sm:leading-[0.92]">
            {profile.name.split(" ").map((namePart) => (
              <span className="block" key={namePart}>
                {namePart}
              </span>
            ))}
          </h1>
          <div className="mt-6 flex justify-center text-body text-muted">
            <RotatingTagline phrases={heroRoles} />
          </div>
          <p className="mx-auto mt-5 max-w-3xl text-small text-muted sm:mt-6 sm:text-body">
            {getLeadSummary(profile.summary)}
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:mt-9 sm:flex-row">
            <a
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white bg-white px-6 py-3 text-small font-bold uppercase text-[#071528] shadow-[0_18px_48px_rgba(255,255,255,0.2)] transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[0_22px_60px_rgba(255,255,255,0.28)] focus-ring sm:w-fit"
              data-cursor="hover"
              href="/resume.pdf"
              target="_blank"
            >
              <Eye aria-hidden="true" className="h-4 w-4" />
              View CV
            </a>
            <a
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/45 bg-white/10 px-6 py-3 text-small font-bold uppercase text-foreground shadow-inset transition-[border-color,background-color,transform] hover:-translate-y-0.5 hover:border-beige/70 hover:bg-white/20 focus-ring sm:w-fit"
              data-cursor="hover"
              download
              href="/resume.pdf"
            >
              <Download aria-hidden="true" className="h-4 w-4" />
              Download CV
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[18.5rem] sm:max-w-[24rem] lg:max-w-[29rem]">
          <div className="glass-panel glass-cool relative overflow-visible rounded-panel p-3 sm:p-5">
            <ProfilePhoto
              className="max-w-[17rem] sm:max-w-[23rem]"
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
