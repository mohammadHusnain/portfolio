import { Bot, Building2, ExternalLink, MapPin } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Image from "next/image";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Starfield } from "@/components/space/CelestialDecor";
import { buttonClassName } from "@/components/ui/Button";
import { flagshipProjects } from "@/data/portfolio";
import type { FlagshipProject } from "@/data/portfolio";
import { cx } from "@/lib/utils";

const toneClasses: Record<FlagshipProject["tone"], string> = {
  amber: "text-amber border-amber/40 bg-amber/10",
  coral: "text-coral border-coral/40 bg-coral/10",
  cyan: "text-aqua border-aqua/40 bg-aqua/10",
};

const icons: Record<FlagshipProject["icon"], LucideIcon> = {
  bot: Bot,
  building: Building2,
  map: MapPin,
};

function FlagshipProjectCard({ project }: { project: FlagshipProject }) {
  const Icon = icons[project.icon];
  const toneClassName = toneClasses[project.tone];

  return (
    <article
      className="surface-panel animated-glow-card balanced-card group flex h-full flex-col gap-5 p-5 sm:p-6"
      data-cursor="hover"
    >
      <div className="relative h-32 overflow-hidden rounded-control border border-border/40 bg-background/40 sm:h-36">
        <Image
          alt={project.imageAlt}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          fill
          sizes="(min-width: 1280px) 24rem, (min-width: 640px) 45vw, 90vw"
          src={project.image}
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,7,19,0.05),rgba(2,7,19,0.55))]" />
        <span
          className={cx(
            "absolute left-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur",
            toneClassName
          )}
        >
          <Icon aria-hidden="true" className="h-4 w-4" strokeWidth={1.8} />
        </span>
      </div>

      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-h4 font-bold text-foreground">
            {project.name}
          </h3>
          <p className="mt-1 text-small font-semibold text-muted">
            {project.tagline}
          </p>
        </div>
        <span
          className={cx(
            "shrink-0 rounded-full border px-2.5 py-1 text-[0.7rem] font-semibold uppercase",
            toneClassName
          )}
        >
          {project.category}
        </span>
      </div>

      <p className="text-small text-muted">{project.description}</p>

      <div className="mt-auto flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[0.72rem] font-semibold text-slate-200"
            key={tag}
          >
            {tag}
          </span>
        ))}
      </div>

      <a
        className={buttonClassName("secondary", "w-full")}
        data-cursor="hover"
        href={project.href}
        rel="noreferrer"
        target="_blank"
      >
        Visit Live Site
        <ExternalLink aria-hidden="true" className="h-4 w-4" />
      </a>
    </article>
  );
}

export function Portfolio() {
  return (
    <section
      className="section-pad scroll-mt-18"
      data-section="portfolio"
      id="portfolio"
    >
      <div className="celestial-layer">
        <Starfield className="opacity-20" />
      </div>

      <div className="portfolio-container relative z-10">
        <div className="mx-auto max-w-3xl text-center" data-reveal-item>
          <p className="section-kicker">PORTFOLIO</p>
          <SplitHeading
            accent="Projects"
            accentStyle="gradient-cyan-purple"
            className="mx-auto"
            lead="Selected"
          />
          <p className="mt-5 max-w-2xl text-small text-muted sm:text-body">
            Production work shipped for real users — built, deployed, and
            live today.
          </p>
        </div>

        <div className="mt-12 balanced-grid-wide sm:mt-14">
          {flagshipProjects.map((project) => (
            <FlagshipProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
