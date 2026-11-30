import { BookOpen, MapPin } from "lucide-react";
import Image from "next/image";
import { education } from "@/data/education";

export function Education() {
  const item = education[0];

  if (!item) {
    return null;
  }

  return (
    <section
      className="section-pad scroll-mt-18"
      data-section="education"
      id="education"
    >
      <div className="portfolio-container relative z-10">
        <article
          className="glass-panel glass-warm relative overflow-hidden p-5 sm:p-8 lg:p-10"
          data-reveal-item
        >
          <div className="pointer-events-none absolute -right-28 top-6 h-72 w-72 rounded-full bg-beige/10 blur-2xl" />

          <div className="relative z-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-center">
            <div className="min-w-0">
              <div className="flex flex-wrap items-start gap-3 sm:gap-4">
                <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white shadow-[0_0_18px_4px_rgba(30,80,180,0.35),inset_0_1px_0_rgba(255,255,255,0.16),0_18px_44px_rgba(112,31,53,0.18)] ring-2 ring-blue-500/30 sm:h-16 sm:w-16">
                  <Image
                    alt="COMSATS University"
                    className="rounded-full object-contain"
                    height={48}
                    src="/logos/comsats.png"
                    width={48}
                  />
                </span>
                <div className="min-w-0">
                  <p className="text-small font-semibold uppercase text-beige">
                    CUI Lahore
                  </p>
                  <p className="mt-2 flex flex-wrap items-center gap-2 text-small font-semibold uppercase text-muted">
                    <MapPin aria-hidden="true" className="h-4 w-4 text-beige/70" />
                    {item.campus} / {item.location}
                  </p>
                </div>
              </div>

              <h2 className="mt-7 break-words font-display text-h3 font-bold text-foreground sm:mt-8 sm:text-h2">
                {item.degree}
              </h2>

              {item.cgpa ? (
                <div className="mt-5 inline-flex max-w-full rounded-full border border-beige/40 bg-background/35 px-4 py-2 text-small font-semibold uppercase text-foreground shadow-inset sm:mt-6">
                  CGPA {item.cgpa}
                </div>
              ) : null}

              <div className="mt-8 border-t border-border/45 pt-6">
                <p className="flex items-center gap-2 text-small font-semibold uppercase text-muted">
                  <BookOpen aria-hidden="true" className="h-4 w-4 text-beige/70" />
                  Coursework
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.coursework.map((course) => (
                    <span
                      className="max-w-full break-words rounded-full bg-background/35 px-3 py-1.5 text-small font-semibold text-foreground shadow-inset"
                      key={course}
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="relative mx-auto grid aspect-square w-44 place-items-center sm:w-52 lg:w-64">
              <div className="absolute inset-0 rounded-full bg-[repeating-conic-gradient(from_0deg,rgba(30,80,180,0.5)_0deg_7deg,transparent_7deg_13deg)] p-[3px] opacity-80">
                <div className="h-full w-full rounded-full bg-background/60" />
              </div>
              <div className="absolute inset-0 rounded-full opacity-40 blur-xl" style={{ background: "radial-gradient(circle, rgba(30,80,180,0.6), transparent 70%)" }} />
              <div className="relative grid h-[74%] w-[74%] place-items-center overflow-hidden rounded-full border border-blue-400/30 bg-white/90 p-4 shadow-[0_0_24px_6px_rgba(30,80,180,0.3),inset_0_1px_0_rgba(255,255,255,0.12),0_20px_60px_rgba(0,0,0,0.22)]">
                <Image
                  alt="COMSATS University Islamabad"
                  className="rounded-full object-contain"
                  height={160}
                  src="/logos/comsats.png"
                  width={160}
                />
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
