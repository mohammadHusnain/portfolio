"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { SkillIcon } from "@/lib/getSkillIcon";
import { getProjectTagIcon } from "@/lib/getProjectTagIcon";
import { useTilt } from "@/lib/motion";
import { cx } from "@/lib/utils";
import type { Project } from "@/types";

interface ProjectCardProps {
  active: boolean;
  index: number;
  project: Project;
}

const projectAccentClasses: Record<string, string> = {
  intellihire: "text-sky-300 border-sky-300/45 bg-sky-300/10",
  rideora: "text-orange-300 border-orange-300/45 bg-orange-300/10",
  skillswap: "text-emerald-300 border-emerald-300/45 bg-emerald-300/10",
  societrix: "text-amber border-amber/45 bg-amber/10",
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

export function ProjectCard({ active, index, project }: ProjectCardProps) {
  const tilt = useTilt<HTMLElement>(5);
  const githubLink = getGitHubLink(project);
  const liveLink = getLiveLink(project);
  const accentClassName = getProjectAccent(project.id);

  return (
    <motion.article
      animate={{ opacity: active ? 1 : 0.58, scale: active ? 1 : 0.92 }}
      aria-label={project.title}
      className="project-card group relative min-h-[30rem] overflow-hidden rounded-panel border border-white/15 bg-slate-950/60 shadow-[0_26px_90px_rgba(0,0,0,0.35)] outline-none backdrop-blur-xl sm:min-h-[34rem]"
      data-cursor="hover"
      data-reveal-item
      {...tilt.bind}
      style={tilt.style}
      transition={{ duration: 0.28, ease: "easeOut" }}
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
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_26%_18%,rgba(255,255,255,0.12),transparent_28%)] mix-blend-screen" />
        <div
          className={cx(
            "absolute left-5 top-5 z-10 rounded-full border px-3 py-1.5 text-small font-semibold",
            accentClassName
          )}
        >
          {getProjectNumber(index)}
        </div>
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
                className="grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-white/10 text-white shadow-inset backdrop-blur transition-colors hover:border-accent hover:text-accent focus-ring sm:h-11 sm:w-11"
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
                className="grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-white/10 text-white shadow-inset backdrop-blur transition-colors hover:border-amber hover:text-amber focus-ring sm:h-11 sm:w-11"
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
                className="inline-flex min-h-8 max-w-full items-center gap-2 rounded-full border border-white/15 bg-white/10 px-2.5 py-1.5 text-[0.75rem] font-semibold text-slate-200 shadow-inset backdrop-blur sm:min-h-9 sm:px-3 sm:text-small"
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
    </motion.article>
  );
}
