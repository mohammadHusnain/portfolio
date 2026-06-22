"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { certifications } from "@/data/certifications";
import { useReducedMotion } from "@/lib/useReducedMotion";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function Certifications() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion) {
        return;
      }

      gsap.from(".credential-card", {
        opacity: 0,
        rotateX: -8,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 72%",
          toggleActions: "play none none reverse",
        },
        stagger: 0.1,
        y: 30,
      });
    },
    { dependencies: [reducedMotion], scope: sectionRef }
  );

  return (
    <section
      className="section-pad scroll-mt-18"
      data-section="certifications"
      id="certifications"
      ref={sectionRef}
    >
      <div className="portfolio-container">
        <div className="max-w-3xl">
          <p className="section-kicker">CREDENTIALS</p>
          <h2 className="section-heading">Proof of practice</h2>
        </div>

        <div className="mt-12 balanced-grid">
          {certifications.map((certification, index) => (
            <article
              className="credential-card balanced-card surface-panel topographic-panel p-6"
              data-cursor="hover"
              key={certification.id}
            >
              <p className="text-small font-semibold text-amber">
                {(index + 1).toString().padStart(2, "0")} / Credential
              </p>
              <h3 className="mt-5 font-display text-h4 font-semibold text-foreground">
                {certification.title}
              </h3>
              <p className="mt-4 text-small font-semibold uppercase text-muted">
                {certification.issuer}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
