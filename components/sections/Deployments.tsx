"use client";

import type { LucideIcon } from "lucide-react";
import {
  Cloud,
  CloudCog,
  GitBranch,
  Globe2,
  HardDrive,
  Network,
  Route,
  Server,
} from "lucide-react";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TiltCard } from "@/components/ui/TiltCard";
import { useReducedMotion } from "@/lib/useReducedMotion";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface DeploymentCapability {
  title: string;
  detail: string;
  Icon: LucideIcon;
}

const deployments: DeploymentCapability[] = [
  {
    title: "AWS EC2",
    detail: "Compute instances, PM2 processes, and production runtime setup.",
    Icon: Server,
  },
  {
    title: "AWS S3",
    detail: "Static assets, media storage, and deployment-ready buckets.",
    Icon: HardDrive,
  },
  {
    title: "CloudFront",
    detail: "CDN distribution, caching strategy, and global delivery.",
    Icon: Globe2,
  },
  {
    title: "Elastic Beanstalk",
    detail: "Managed application environments for fast backend releases.",
    Icon: CloudCog,
  },
  {
    title: "Route53",
    detail: "DNS routing, domains, and production traffic management.",
    Icon: Route,
  },
  {
    title: "Nginx Reverse Proxy",
    detail: "SSL-ready routing between clients, APIs, and Node services.",
    Icon: Network,
  },
  {
    title: "CI/CD Pipelines",
    detail: "Repeatable build, test, and release flows with GitHub Actions.",
    Icon: GitBranch,
  },
];

const cloudParticles = Array.from({ length: 9 }, (_, index) => index);

function DeploymentDiagram({ Icon }: { Icon: LucideIcon }) {
  return (
    <div className="deployment-diagram" aria-hidden="true">
      <span className="diagram-node diagram-node-source">
        <GitBranch className="h-4 w-4" />
      </span>
      <span className="diagram-node diagram-node-cloud">
        <Cloud className="h-5 w-5" />
      </span>
      <span className="diagram-node diagram-node-target">
        <Icon className="h-5 w-5" />
      </span>
      <span className="diagram-line diagram-line-a" />
      <span className="diagram-line diagram-line-b" />
    </div>
  );
}

export function Deployments() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const section = sectionRef.current;

      if (!section || reducedMotion) {
        return;
      }

      const heading = section.querySelector(".deployments-heading");
      const cards = gsap.utils.toArray<HTMLElement>(".deployment-card");

      gsap.set(heading, { opacity: 0, y: 34 });
      gsap.set(cards, {
        opacity: 0,
        rotateZ: (index: number) => (index % 2 === 0 ? -1.8 : 1.8),
        y: 54,
      });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 72%",
          end: "bottom 42%",
          toggleActions: "play none none reverse",
        },
      });

      timeline
        .to(heading, {
          duration: 0.62,
          ease: "power3.out",
          opacity: 1,
          y: 0,
        })
        .to(
          cards,
          {
            duration: 0.68,
            ease: "power3.out",
            opacity: 1,
            rotateZ: 0,
            stagger: 0.08,
            y: 0,
          },
          "-=0.32"
        );
    },
    { dependencies: [reducedMotion], scope: sectionRef }
  );

  return (
    <section
      className="section-pad relative scroll-mt-18 overflow-hidden"
      data-section="deployments"
      id="deployments"
      ref={sectionRef}
    >
      <div
        aria-hidden="true"
        className="section-depth-field section-depth-field-deployments"
      />
      <div className="portfolio-container">
        <div className="deployments-heading max-w-3xl">
          <p className="section-kicker">DEPLOYMENTS</p>
          <h2 className="section-heading">From development to production</h2>
          <p className="mt-5 max-w-2xl text-body text-muted">
            Practical deployment workflows across cloud hosting, delivery,
            routing, and release automation.
          </p>
        </div>

        <div className="mt-12 balanced-grid-compact">
          {deployments.map(({ detail, Icon, title }, index) => (
            <TiltCard
              className="deployment-card animated-glow-card group balanced-card relative min-h-72 overflow-hidden p-6"
              key={title}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
              >
                {cloudParticles.map((particle) => (
                  <span
                    className="cloud-particle absolute rounded-full bg-aqua/70 shadow-glow"
                    key={particle}
                    style={{
                      animationDelay: `${particle * 0.21}s`,
                      left: `${9 + ((particle * 27 + index * 5) % 78)}%`,
                      top: `${13 + ((particle * 19 + index * 9) % 70)}%`,
                    }}
                  />
                ))}
              </div>

              <div className="relative z-10 flex h-full flex-col justify-between">
                <div className="flex items-start justify-between gap-4">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-control border border-border bg-background/45 text-accent shadow-inset transition-colors group-hover:text-aqua">
                    <Icon aria-hidden="true" className="h-6 w-6" />
                  </span>
                  <span className="text-small font-semibold uppercase text-amber">
                    Cloud
                  </span>
                </div>

                <DeploymentDiagram Icon={Icon} />

                <div>
                  <h3 className="font-display text-h4 font-semibold text-foreground">
                    {title}
                  </h3>
                  <p className="mt-3 text-small text-muted">{detail}</p>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
