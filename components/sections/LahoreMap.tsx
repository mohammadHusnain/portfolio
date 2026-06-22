"use client";

import { useState } from "react";
import { FileText, Mail, MapPin } from "lucide-react";
import { FaLinkedin } from "react-icons/fa6";
import { SiGithub } from "react-icons/si";
import { Magnetic } from "@/components/ui/Magnetic";
import { profile } from "@/data/profile";

const mapUrl =
  "https://www.openstreetmap.org/export/embed.html?bbox=74.295%2C31.455%2C74.43%2C31.585&layer=mapnik&marker=31.5204%2C74.3587";

const mapParticles = Array.from({ length: 12 }, (_, index) => index);

export function LahoreMap() {
  const [markerHovered, setMarkerHovered] = useState(false);
  const linkedIn = profile.socials.find(
    (social) => social.platform === "linkedin"
  );
  const gitHub = profile.socials.find((social) => social.platform === "github");

  return (
    <div className="contact-panel glass-panel glass-dusk topographic-panel mt-8 grid gap-6 p-5 sm:p-6 lg:grid-cols-[1fr_0.72fr]">
      <div className="relative min-h-[22rem] overflow-hidden rounded-panel border border-border/70 bg-background/40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10"
        >
          {mapParticles.map((particle) => (
            <span
              className="map-particle absolute rounded-full bg-accent shadow-glow"
              key={particle}
              style={{
                animationDelay: `${particle * 0.18}s`,
                left: `${12 + ((particle * 23) % 76)}%`,
                top: `${10 + ((particle * 31) % 78)}%`,
              }}
            />
          ))}
        </div>
        <iframe
          aria-label="Interactive map centered on Lahore, Pakistan"
          className="h-full min-h-[22rem] w-full border-0 opacity-80 contrast-125 grayscale invert transition-[filter,opacity] duration-700"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          src={mapUrl}
          title="Lahore, Pakistan map"
        />
        <button
          aria-label="Lahore, Pakistan marker"
          className="absolute left-1/2 top-1/2 z-10 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-accent bg-background/80 text-accent shadow-glow backdrop-blur transition-transform hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
          data-cursor="hover"
          onMouseEnter={() => setMarkerHovered(true)}
          onMouseLeave={() => setMarkerHovered(false)}
          onFocus={() => setMarkerHovered(true)}
          onBlur={() => setMarkerHovered(false)}
          type="button"
        >
          <MapPin aria-hidden="true" className="h-5 w-5" />
          <span className="absolute inset-0 rounded-full border border-accent/50 animate-ping" />
        </button>
        <div
          className={`absolute left-1/2 top-[calc(50%-4rem)] z-10 w-max max-w-[15rem] -translate-x-1/2 rounded-control border border-border bg-surface/90 px-4 py-2 text-center text-small font-semibold text-foreground shadow-glow backdrop-blur transition-all duration-300 ${
            markerHovered
              ? "translate-y-0 opacity-100"
              : "pointer-events-none translate-y-2 opacity-0"
          }`}
        >
          Currently Building Amazing Products Here
        </div>
      </div>

      <div className="flex flex-col justify-between gap-6">
        <div>
          <p className="section-kicker">Lahore, Pakistan</p>
          <h3 className="mt-4 font-display text-h3 font-semibold text-foreground">
            Building from the heart of Lahore
          </h3>
          <p className="mt-4 text-small text-muted">
            Available for full-stack product builds, AI-enabled hiring tools,
            and polished web experiences.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <Magnetic>
            <a
              className="inline-flex w-full items-center justify-center gap-2 rounded-control border border-border bg-background/35 px-4 py-3 text-small font-semibold uppercase text-foreground transition-colors hover:border-accent hover:text-accent focus-visible:border-accent focus-visible:outline-none"
              data-cursor="hover"
              href={`mailto:${profile.contact.email}`}
            >
              <Mail aria-hidden="true" className="h-4 w-4" />
              Email
            </a>
          </Magnetic>
          {gitHub ? (
            <Magnetic>
              <a
                className="inline-flex w-full items-center justify-center gap-2 rounded-control border border-border bg-background/35 px-4 py-3 text-small font-semibold uppercase text-foreground transition-colors hover:border-accent hover:text-accent focus-visible:border-accent focus-visible:outline-none"
                data-cursor="hover"
                href={gitHub.href}
                rel="noreferrer"
                target="_blank"
              >
                <SiGithub aria-hidden="true" className="h-4 w-4" />
                GitHub
              </a>
            </Magnetic>
          ) : null}
          {linkedIn ? (
            <Magnetic>
              <a
                className="inline-flex w-full items-center justify-center gap-2 rounded-control border border-border bg-background/35 px-4 py-3 text-small font-semibold uppercase text-foreground transition-colors hover:border-accent hover:text-accent focus-visible:border-accent focus-visible:outline-none"
                data-cursor="hover"
                href={linkedIn.href}
                rel="noreferrer"
                target="_blank"
              >
                <FaLinkedin aria-hidden="true" className="h-4 w-4" />
                LinkedIn
              </a>
            </Magnetic>
          ) : null}
          <Magnetic>
            <a
              className="inline-flex w-full items-center justify-center gap-2 rounded-control border border-border bg-background/35 px-4 py-3 text-small font-semibold uppercase text-foreground transition-colors hover:border-accent hover:text-accent focus-visible:border-accent focus-visible:outline-none"
              data-cursor="hover"
              href="/resume.pdf"
              target="_blank"
            >
              <FileText aria-hidden="true" className="h-4 w-4" />
              Resume
            </a>
          </Magnetic>
        </div>
      </div>
    </div>
  );
}
