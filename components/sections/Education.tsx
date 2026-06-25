"use client";

import { BookOpen, GraduationCap, MapPin } from "lucide-react";
import { RingedPlanet } from "@/components/space/CelestialDecor";
import { education } from "@/data/education";
import { useScrollReveal } from "@/lib/motion";

export function Education() {
  const sectionRef = useScrollReveal<HTMLElement>({
    itemSelector: "[data-reveal-item]",
  });
  const item = education[0];

  if (!item) {
    return null;
  }

  return (
    <section
      className="section-pad scroll-mt-18"
      data-section="education"
      id="education"
      ref={sectionRef}
    >
      <div className="celestial-layer">
        <RingedPlanet
          className="celestial-hide-mobile"
          opacity={0.46}
          position={{ right: "-6.5rem", top: "18%" }}
          size={235}
          tilt={-14}
        />
      </div>

      <div className="portfolio-container relative z-10">
        <article
          className="glass-panel glass-warm relative overflow-hidden p-5 sm:p-8 lg:p-10"
          data-reveal-item
        >
          <div className="pointer-events-none absolute -right-28 top-6 h-72 w-72 rounded-full bg-amber/10 blur-3xl" />

          <div className="relative z-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-center">
            <div className="min-w-0">
              <div className="flex flex-wrap items-start gap-3 sm:gap-4">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-panel bg-amber/10 text-amber shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_18px_44px_rgba(251,146,60,0.18)] sm:h-14 sm:w-14">
                  <GraduationCap
                    aria-hidden="true"
                    className="h-6 w-6 sm:h-7 sm:w-7"
                  />
                </span>
                <div className="min-w-0">
                  <p className="text-small font-semibold uppercase text-amber">
                    CUI Lahore
                  </p>
                  <p className="mt-2 flex flex-wrap items-center gap-2 text-small font-semibold uppercase text-muted">
                    <MapPin aria-hidden="true" className="h-4 w-4 text-aqua" />
                    {item.campus} / {item.location}
                  </p>
                </div>
              </div>

              <h2 className="mt-7 break-words font-display text-h3 font-bold text-foreground sm:mt-8 sm:text-h2">
                {item.degree}
              </h2>

              {item.cgpa ? (
                <div className="mt-5 inline-flex max-w-full rounded-full border border-amber/55 bg-background/25 px-4 py-2 text-small font-semibold uppercase text-foreground shadow-inset backdrop-blur sm:mt-6">
                  CGPA {item.cgpa}
                </div>
              ) : null}

              <div className="mt-8 border-t border-border/45 pt-6">
                <p className="flex items-center gap-2 text-small font-semibold uppercase text-muted">
                  <BookOpen aria-hidden="true" className="h-4 w-4 text-amber" />
                  Coursework
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.coursework.map((course) => (
                    <span
                      className="max-w-full break-words rounded-full bg-background/25 px-3 py-1.5 text-small font-semibold text-foreground shadow-inset backdrop-blur"
                      key={course}
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="relative mx-auto grid aspect-square w-44 place-items-center sm:w-52 lg:w-64">
              <div className="absolute inset-0 rounded-full bg-[repeating-conic-gradient(from_0deg,rgba(253,186,116,0.95)_0deg_7deg,transparent_7deg_13deg)] p-[3px] opacity-80">
                <div className="h-full w-full rounded-full bg-background/60" />
              </div>
              <div className="relative grid h-[74%] w-[74%] place-items-center rounded-full border border-amber/35 bg-background/55 p-6 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_20px_60px_rgba(0,0,0,0.22)] backdrop-blur">
                <p className="font-display text-h4 font-bold uppercase text-amber">
                  CUI
                </p>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
