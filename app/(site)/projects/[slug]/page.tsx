import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buttonClassName } from "@/components/ui/Button";
import { projects } from "@/data/projects";
import { SkillIcon } from "@/lib/getSkillIcon";
import { getProjectTagIcon } from "@/lib/getProjectTagIcon";

interface ProjectPageProps {
  params: {
    slug: string;
  };
}

function getProject(slug: string) {
  return projects.find((item) => item.slug === slug);
}

function getNextProject(slug: string) {
  const currentIndex = projects.findIndex((item) => item.slug === slug);

  if (currentIndex < 0) {
    return null;
  }

  return projects[(currentIndex + 1) % projects.length] ?? null;
}

export function generateStaticParams(): ProjectPageProps["params"][] {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export function generateMetadata({ params }: ProjectPageProps): Metadata {
  const project = getProject(params.slug);

  if (!project) {
    return {};
  }

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: `${project.title} | Project`,
      description: project.description,
      images: [
        {
          alt: project.imageAlt,
          height: 630,
          url: project.image,
          width: 1200,
        },
      ],
    },
  };
}

export default function ProjectPage({ params }: ProjectPageProps) {
  const project = getProject(params.slug);

  if (!project) {
    notFound();
  }

  const githubLink = project.links.find((link) => link.label === "GitHub");
  const nextProject = getNextProject(project.slug);

  return (
    <main
      className="section-pad min-h-screen pt-20 sm:pt-24"
      data-project-slug={project.slug}
    >
      <article className="surface-panel portfolio-container-narrow overflow-hidden">
        <div className="relative min-h-[25rem] border-b border-border/80 sm:aspect-[16/9] sm:min-h-0">
          <Image
            alt={project.imageAlt}
            blurDataURL={project.blurDataURL}
            className="object-cover"
            fill
            placeholder="blur"
            priority
            sizes="(min-width: 1280px) 1152px, 100vw"
            src={project.image}
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,7,19,0.14),rgba(2,7,19,0.86))]" />
          <div className="absolute bottom-0 left-0 max-w-4xl p-4 sm:p-10">
            <p className="section-kicker">{project.role}</p>
            <h1 className="mt-3 break-words font-display text-h2 font-semibold text-foreground sm:mt-4 sm:text-h1">
              {project.title}
            </h1>
            <p className="mt-4 max-w-3xl text-small text-muted sm:mt-5 sm:text-body">
              {project.summary}
            </p>
          </div>
        </div>

        <div className="grid min-w-0 gap-8 p-4 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(280px,0.72fr)]">
          <section aria-labelledby="project-description">
            <h2
              className="font-display text-h4 font-semibold text-foreground"
              id="project-description"
            >
              Overview
            </h2>
            <p className="mt-5 text-body text-muted">{project.description}</p>

            <h2 className="mt-10 font-display text-h4 font-semibold text-foreground">
              Highlights
            </h2>
            <ul className="mt-5 grid gap-3 text-small text-muted">
              {project.highlights.map((highlight) => (
                <li className="border-l border-accent/35 pl-4" key={highlight}>
                  {highlight}
                </li>
              ))}
            </ul>
          </section>

          <aside className="topographic-panel rounded-panel border border-border/80 bg-background/35 p-4 sm:p-5">
            <h2 className="font-display text-h4 font-semibold text-foreground">
              Stack
            </h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.technologies.map((technology) => {
                const icon = getProjectTagIcon(technology);

                return (
                  <span
                    className="inline-flex min-h-9 max-w-full items-center gap-2 break-words rounded-control border border-border/80 bg-background/35 px-3 py-1.5 text-small text-muted"
                    key={technology}
                  >
                    {icon ? (
                      <SkillIcon className="h-4 w-4 text-current" icon={icon} />
                    ) : null}
                    {technology}
                  </span>
                );
              })}
            </div>

            <div className="mt-7 grid gap-3">
              {githubLink ? (
                <a
                  className={buttonClassName("primary", "w-full")}
                  data-cursor="hover"
                  href={githubLink.href}
                  rel="noreferrer"
                  target="_blank"
                >
                  View on GitHub
                </a>
              ) : null}
              {project.liveUrl ? (
                <a
                  className={buttonClassName("secondary", "w-full")}
                  data-cursor="hover"
                  href={project.liveUrl}
                  rel="noreferrer"
                  target="_blank"
                >
                  Live Demo
                </a>
              ) : null}
            </div>
          </aside>
        </div>
      </article>

      {nextProject ? (
        <div className="portfolio-container-narrow mt-8">
          <Link
            className="surface-panel flex flex-col items-start justify-between gap-4 p-5 transition-colors hover:border-accent hover:bg-surface-hover focus-visible:border-accent focus-visible:outline-none sm:flex-row sm:items-center sm:gap-5"
            data-cursor="hover"
            href={`/projects/${nextProject.slug}`}
          >
            <span>
              <span className="block text-small font-semibold uppercase text-muted">
                Next project
              </span>
              <span className="mt-1 block font-display text-h4 font-semibold text-foreground">
                {nextProject.title}
              </span>
            </span>
            <span className="text-small font-semibold text-accent">Open</span>
          </Link>
        </div>
      ) : null}
    </main>
  );
}
