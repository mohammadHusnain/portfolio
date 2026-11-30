"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, Building2, ExternalLink, Heart, MapPin, MessageSquare, Truck, Users, X } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Image from "next/image";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { flagshipProjects } from "@/data/portfolio";
import type { FlagshipProject } from "@/data/portfolio";
import { cx } from "@/lib/utils";

const toneClasses: Record<FlagshipProject["tone"], string> = {
  amber: "text-beige border-beige/40 bg-beige/10",
  coral: "text-beige/80 border-beige/30 bg-beige/10",
  cyan: "text-beige/70 border-beige/30 bg-beige/10",
  green: "text-emerald-300 border-emerald-400/30 bg-emerald-400/10",
  blue: "text-blue-300 border-blue-400/30 bg-blue-400/10",
  teal: "text-teal-300 border-teal-400/30 bg-teal-400/10",
};

const icons: Record<FlagshipProject["icon"], LucideIcon> = {
  bot: Bot,
  building: Building2,
  heart: Heart,
  map: MapPin,
  message: MessageSquare,
  truck: Truck,
  users: Users,
};

function CatalogCard({
  project,
  onSelect,
}: {
  project: FlagshipProject;
  onSelect: (project: FlagshipProject) => void;
}) {
  const Icon = icons[project.icon];
  const toneClassName = toneClasses[project.tone];

  return (
    <button
      className="group relative flex w-[320px] shrink-0 flex-col overflow-hidden rounded-panel border border-border/40 bg-surface/60 transition-[transform,box-shadow] hover:-translate-y-1 hover:shadow-glow focus-ring sm:w-[360px]"
      data-cursor="hover"
      onClick={() => onSelect(project)}
      type="button"
    >
      <div className="relative h-40 w-full overflow-hidden sm:h-44">
        <Image
          alt={project.imageAlt}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          fill
          loading="lazy"
          sizes="360px"
          src={project.image}
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,7,19,0.05),rgba(2,7,19,0.6))]" />
        <span
          className={cx(
            "absolute left-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full border bg-black/30",
            toneClassName
          )}
        >
          <Icon aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.8} />
        </span>
        <span
          className={cx(
            "absolute right-3 top-3 rounded-full border px-2 py-0.5 text-[0.65rem] font-semibold uppercase bg-black/30",
            toneClassName
          )}
        >
          {project.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col items-center gap-2 p-4 text-center">
        <h3 className="font-display text-h4 font-bold text-foreground">
          {project.name}
        </h3>
        <p className="text-small text-muted line-clamp-2">{project.tagline}</p>
        <a
          className="mt-1 inline-flex items-center gap-2 self-center rounded-full border-2 border-beige bg-beige px-3.5 py-1.5 text-[0.7rem] font-bold uppercase tracking-wide text-slate-950 shadow-[0_0_16px_4px_rgba(232,220,200,0.35),0_0_32px_8px_rgba(232,220,200,0.18)] transition-all duration-300 hover:shadow-[0_0_22px_6px_rgba(232,220,200,0.5),0_0_44px_12px_rgba(232,220,200,0.22)] hover:scale-105"
          data-cursor="hover"
          href={project.href}
          onClick={(e) => e.stopPropagation()}
          rel="noreferrer"
          target="_blank"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          View Live
          <ExternalLink aria-hidden="true" className="h-3 w-3" />
        </a>
      </div>
    </button>
  );
}

function ProjectDetailPopup({
  project,
  onClose,
}: {
  project: FlagshipProject;
  onClose: () => void;
}) {
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleKeyDown);
    panelRef.current?.focus();
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const Icon = icons[project.icon];
  const toneClassName = toneClasses[project.tone];

  return (
    <motion.div
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      exit={{ opacity: 0 }}
      initial={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <div
        className="absolute inset-0 bg-background/80"
        onClick={onClose}
      />
      <motion.article
        ref={panelRef}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="glass-panel glass-cool relative z-10 mx-auto max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-panel p-5 outline-none sm:p-7"
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        tabIndex={-1}
        transition={{ duration: 0.25, ease: "easeOut" }}
      >
        <button
          aria-label="Close project details"
          className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full border border-border/60 bg-background/60 text-foreground transition-colors hover:border-accent hover:text-accent focus-ring"
          onClick={onClose}
          type="button"
        >
          <X aria-hidden="true" className="h-4 w-4" />
        </button>

        <div className="relative h-48 overflow-hidden rounded-control border border-border/40 sm:h-56">
          <Image
            alt={project.imageAlt}
            className="object-cover"
            fill
            sizes="640px"
            src={project.image}
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,7,19,0.05),rgba(2,7,19,0.45))]" />
          <span
            className={cx(
              "absolute left-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border bg-black/30",
              toneClassName
            )}
          >
            <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.8} />
          </span>
        </div>

        <div className="mt-5 flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-h3 font-bold text-foreground">
              {project.name}
            </h3>
            <p className="mt-1 text-body font-semibold text-muted">
              {project.tagline}
            </p>
          </div>
          <span
            className={cx(
              "shrink-0 rounded-full border px-3 py-1 text-[0.7rem] font-semibold uppercase",
              toneClassName
            )}
          >
            {project.category}
          </span>
        </div>

        <p className="mt-4 text-body text-muted">{project.description}</p>

        <div className="mt-5 flex flex-wrap gap-2">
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
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full border border-accent/45 bg-accent/10 px-6 py-3 text-small font-bold uppercase text-accent transition-colors hover:bg-accent/20 focus-ring"
          data-cursor="hover"
          href={project.href}
          rel="noreferrer"
          target="_blank"
        >
          Visit Live Site
          <ExternalLink aria-hidden="true" className="h-4 w-4" />
        </a>
      </motion.article>
    </motion.div>
  );
}

export function Portfolio() {
  const [selected, setSelected] = useState<FlagshipProject | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);

  const handleClose = useCallback(() => setSelected(null), []);

  const duplicated = [...flagshipProjects, ...flagshipProjects];

  return (
    <section
      className="scroll-mt-18 overflow-hidden py-16 sm:py-24 lg:py-32"
      data-section="portfolio"
      id="portfolio"
    >
      <div className="portfolio-container relative z-10">
        <div className="mx-auto max-w-3xl text-center" data-reveal-item>
          <p className="section-kicker">WORK</p>
          <SplitHeading
            accent="Work"
            accentStyle="gradient-cyan-purple"
            className="mx-auto"
            lead="Selected"
          />
          <p className="mt-5 max-w-2xl text-small text-muted sm:text-body">
            Products I helped ship from zero to production — real users,
            real traffic, real outcomes.
          </p>
        </div>
      </div>

      <div
        className="mt-12 sm:mt-14"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div
          ref={trackRef}
          className="flex gap-5"
          style={{
            animation: "catalog-scroll 30s linear infinite",
            animationPlayState: isPaused ? "paused" : "running",
            width: "max-content",
          }}
        >
          {duplicated.map((project, i) => (
            <CatalogCard
              key={`${project.id}-${i}`}
              onSelect={setSelected}
              project={project}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected ? (
          <ProjectDetailPopup onClose={handleClose} project={selected} />
        ) : null}
      </AnimatePresence>
    </section>
  );
}
