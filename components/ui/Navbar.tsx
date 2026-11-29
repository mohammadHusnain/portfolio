"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, Sparkles, X } from "lucide-react";
import { profile } from "@/data/profile";
import { cx } from "@/lib/utils";

const navLinks = [
  { href: "#portfolio", label: "Portfolio" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#education", label: "Education" },
  { href: "#projects", label: "Projects" },
  { href: "#socials", label: "Socials" },
  { href: "#contact", label: "Contact" },
] as const;

const observedLinks = [{ href: "#hero", label: "Hero" }, ...navLinks] as const;

type SectionId = (typeof observedLinks)[number]["href"];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<SectionId>("#hero");
  const [hasScrolled, setHasScrolled] = useState(false);
  const initials = profile.name
    .split(" ")
    .map((part) => part.at(0))
    .filter(Boolean)
    .slice(0, 2)
    .join("");

  useEffect(() => {
    let frameId = 0;

    function updateScrolledState() {
      frameId = 0;
      setHasScrolled(window.scrollY > 40);
    }

    function queueScrollCheck() {
      if (frameId) return;
      frameId = requestAnimationFrame(updateScrolledState);
    }

    updateScrolledState();
    window.addEventListener("scroll", queueScrollCheck, { passive: true });

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", queueScrollCheck);
    };
  }, []);

  useEffect(() => {
    const sections = observedLinks
      .map((link) => document.querySelector(link.href))
      .filter((section): section is Element => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}` as SectionId);
          }
        });
      },
      {
        rootMargin: "-36% 0px -52% 0px",
        threshold: 0.08,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
    };
  }, []);

  function closeMenu() {
    setIsOpen(false);
  }

  function handleNavClick(href: SectionId) {
    closeMenu();
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <header className="sticky top-4 z-50 flex justify-center px-4">
      <nav
        aria-label="Primary"
        className={cx(
          "glass-panel glass-cool pointer-events-auto flex max-w-[calc(100vw-2rem)] items-center rounded-full border px-2 transition-all duration-300",
          hasScrolled
            ? "h-12 gap-2 bg-background/70 shadow-glow backdrop-blur-2xl"
            : "h-14 gap-3 bg-background/50 backdrop-blur-xl"
        )}
      >
        <a
          aria-label={`${profile.name} home`}
          className="group inline-flex h-10 items-center gap-2 rounded-full px-2 text-small font-semibold text-foreground transition-colors hover:text-accent focus-ring"
          data-cursor="hover"
          href="#hero"
          onClick={(event) => {
            event.preventDefault();
            handleNavClick("#hero");
          }}
        >
          <Sparkles
            aria-hidden="true"
            className="h-4 w-4 text-amber transition-transform duration-300 group-hover:rotate-12"
          />
          <span className="grid h-8 w-8 place-items-center rounded-full border border-accent/45 bg-accent/10 font-display text-[0.72rem] font-bold text-accent shadow-inset">
            {initials}
          </span>
        </a>

        <span
          aria-hidden="true"
          className="hidden h-7 w-px bg-gradient-to-b from-transparent via-white/28 to-transparent md:block"
        />

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const isActive = activeHref === link.href;

            return (
              <a
                aria-current={isActive ? "page" : undefined}
                className={cx(
                  "relative inline-flex h-9 items-center rounded-full px-3 text-[0.72rem] font-semibold uppercase transition-colors duration-300 focus-ring",
                  isActive ? "text-foreground" : "text-muted hover:text-foreground"
                )}
                data-cursor="hover"
                href={link.href}
                key={link.href}
                onClick={(event) => {
                  event.preventDefault();
                  handleNavClick(link.href);
                }}
              >
                {link.label}
                {isActive ? (
                  <motion.span
                    className="absolute inset-x-3 bottom-1 h-px rounded-full bg-accent shadow-glow"
                    layoutId="nav-underline"
                  />
                ) : null}
              </a>
            );
          })}
        </div>

        <button
          aria-controls="mobile-navigation"
          aria-expanded={isOpen}
          aria-label="Toggle navigation menu"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border/60 bg-background/35 text-foreground transition-colors hover:border-accent hover:text-accent focus-ring md:hidden"
          data-cursor="hover"
          onClick={() => setIsOpen((current) => !current)}
          type="button"
        >
          {isOpen ? (
            <X aria-hidden="true" className="h-5 w-5" />
          ) : (
            <Menu aria-hidden="true" className="h-5 w-5" />
          )}
        </button>
      </nav>

      <div
        aria-hidden={!isOpen}
        className={cx(
          "fixed inset-0 z-40 bg-background/45 backdrop-blur-sm transition-opacity md:hidden",
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        )}
        onClick={closeMenu}
      />

      <aside
        className={cx(
          "glass-panel glass-cool fixed left-4 right-4 top-20 z-50 rounded-panel p-3 transition-[opacity,transform] duration-300 md:hidden",
          isOpen
            ? "translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-3 opacity-0"
        )}
        id="mobile-navigation"
      >
        <div className="grid gap-1">
          {navLinks.map((link) => {
            const isActive = activeHref === link.href;

            return (
              <a
                className={cx(
                  "flex min-h-12 items-center justify-between rounded-control px-4 text-small font-semibold uppercase transition-colors focus-ring",
                  isActive
                    ? "bg-accent/10 text-accent"
                    : "text-foreground hover:bg-surface-hover/50"
                )}
                data-cursor="hover"
                href={link.href}
                key={link.href}
                onClick={(event) => {
                  event.preventDefault();
                  handleNavClick(link.href);
                }}
              >
                {link.label}
                <span
                  className={cx(
                    "h-2 w-2 rounded-full border",
                    isActive ? "border-accent bg-accent" : "border-border/70"
                  )}
                />
              </a>
            );
          })}
        </div>
      </aside>
    </header>
  );
}
