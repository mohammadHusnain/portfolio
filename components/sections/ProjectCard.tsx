"use client";

import { memo } from "react";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { SkillIcon } from "@/lib/getSkillIcon";
import { getProjectTagIcon } from "@/lib/getProjectTagIcon";
import { cx } from "@/lib/utils";
import type { Project } from "@/types";

interface ProjectCardProps {
  active: boolean;
  index: number;
  project: Project;
}

const projectAccentClasses: Record<string, string> = {
  dispatchtrack: "text-emerald-300 border-emerald-400/35 bg-emerald-400/10",
  openmrs: "text-blue-300 border-blue-400/35 bg-blue-400/10",
  civicrm: "text-teal-300 border-teal-400/35 bg-teal-400/10",
  fleep: "text-blue-300 border-blue-400/35 bg-blue-400/10",
  intellihire: "text-beige/80 border-beige/35 bg-beige/10",
  rideora: "text-beige border-beige/35 bg-beige/10",
  skillswap: "text-beige/70 border-beige/30 bg-beige/10",
  societrix: "text-beige border-beige/45 bg-beige/10",
};

function getProjectAccent(projectId: string) {
  return (
    projectAccentClasses[projectId] ??
    projectAccentClasses.intellihire ??
    "text-sky-300 border-sky-300/45 bg-sky-300/10"
  );
}

function getProjectNumber(index: number) {
  return (index + 1).toString().padStart(2, "0");
}

function getGitHubLink(project: Project) {
  return project.links.find((link) =>
    link.label.toLowerCase().includes("github")
  );
}

function getLiveLink(project: Project) {
  return (
    project.links.find((link) => link.label.toLowerCase().includes("live")) ??
    (project.liveUrl ? { href: project.liveUrl, label: "Live Preview" } : null)
  );
}

export const ProjectCard = memo(function ProjectCard({ active, index, project }: ProjectCardProps) {
  const githubLink = getGitHubLink(project);
  const liveLink = getLiveLink(project);
  const accentClassName = getProjectAccent(project.id);

  return (
    <article
      aria-label={project.title}
      className={cx(
        "project-card group relative min-h-[30rem] overflow-hidden rounded-panel border border-white/15 bg-slate-950/70 shadow-[0_26px_90px_rgba(0,0,0,0.35)] outline-none transition-[opacity,transform] duration-300 ease-out sm:min-h-[34rem]",
        active ? "scale-100 opacity-100" : "scale-[0.92] opacity-[0.58]"
      )}
      data-cursor="hover"
      data-reveal-item
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 translate-x-[-120%] bg-[linear-gradient(110deg,transparent,rgba(255,255,255,0.2),transparent)] opacity-0 transition-[opacity,transform] duration-700 group-hover:translate-x-[120%] group-hover:opacity-100"
      />

      <div className="relative min-h-[14rem] overflow-hidden sm:min-h-[18rem]">
        <Image
          alt={project.imageAlt}
          blurDataURL={project.blurDataURL}
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          fill
          placeholder="blur"
          sizes="(min-width: 1280px) 52rem, (min-width: 768px) 72vw, 86vw"
          src={project.image}
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,7,19,0.04),rgba(2,7,19,0.8))]" />
        <div
          className={cx(
            "absolute left-5 top-5 z-10 rounded-full border px-3 py-1.5 text-small font-semibold",
            accentClassName
          )}
        >
          {getProjectNumber(index)}
        </div>
        {liveLink ? (
          <a
            aria-label={`View ${project.title} live`}
            className="absolute right-4 top-4 z-10 inline-flex items-center gap-2 rounded-full border-2 border-beige bg-beige px-4 py-2 text-[0.78rem] font-bold uppercase tracking-wide text-slate-950 shadow-[0_0_20px_5px_rgba(232,220,200,0.4),0_0_40px_10px_rgba(232,220,200,0.2)] transition-all duration-300 hover:shadow-[0_0_28px_8px_rgba(232,220,200,0.55),0_0_56px_14px_rgba(232,220,200,0.25)] hover:scale-105 focus-ring"
            data-cursor="hover"
            href={liveLink.href}
            onClick={(e) => e.stopPropagation()}
            rel="noreferrer"
            target="_blank"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            View Live
            <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
          </a>
        ) : null}
      </div>

      <div className="relative z-10 -mt-16 flex min-h-[16rem] flex-col justify-end bg-[linear-gradient(180deg,transparent,rgba(2,7,19,0.82)_28%,rgba(2,7,19,0.98))] p-4 sm:-mt-20 sm:min-h-[18rem] sm:p-7">
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-5">
          <div className="min-w-0">
            <p className="text-small font-semibold uppercase text-muted">
              {project.summary}
            </p>
            <h3
              className={cx(
                "mt-2 break-words font-display text-h4 font-bold uppercase sm:mt-3 sm:text-h3",
                accentClassName.split(" ").at(0)
              )}
            >
              {project.title}
            </h3>
          </div>

          <div className="flex shrink-0 gap-2">
            {githubLink ? (
              <a
                aria-label={`${project.title} GitHub repository`}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-white/10 text-white shadow-inset transition-colors hover:border-accent hover:text-accent focus-ring sm:h-11 sm:w-11"
                data-cursor="hover"
                href={githubLink.href}
                rel="noreferrer"
                target="_blank"
              >
                <SiGithub aria-hidden="true" className="h-5 w-5" />
              </a>
            ) : null}
            {liveLink ? (
              <a
                aria-label={`${project.title} ${liveLink.label}`}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-white/10 text-white shadow-inset transition-colors hover:border-beige hover:text-beige focus-ring sm:h-11 sm:w-11"
                data-cursor="hover"
                href={liveLink.href}
                rel="noreferrer"
                target="_blank"
              >
                <ExternalLink aria-hidden="true" className="h-5 w-5" />
              </a>
            ) : null}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2 sm:mt-6">
          {project.technologies.map((tag) => {
            const icon = getProjectTagIcon(tag);

            return (
              <span
                className="inline-flex min-h-8 max-w-full items-center gap-2 rounded-full border border-white/15 bg-white/10 px-2.5 py-1.5 text-[0.75rem] font-semibold text-slate-200 shadow-inset sm:min-h-9 sm:px-3 sm:text-small"
                key={`${project.id}-${tag}`}
              >
                {icon ? (
                  <SkillIcon className="h-4 w-4 text-current" icon={icon} />
                ) : null}
                {tag}
              </span>
            );
          })}
        </div>
      </div>
    </article>
  );
});
