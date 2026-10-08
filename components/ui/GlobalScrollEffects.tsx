"use client";

import { useEffect } from "react";

export function GlobalScrollEffects() {
  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("[data-section]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.toggleAttribute("data-inview", entry.isIntersecting);
        });
      },
      {
        rootMargin: "-12% 0px -18% 0px",
        threshold: 0.16,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
    };
  }, []);

  return null;
}
