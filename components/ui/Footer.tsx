import { Mail } from "lucide-react";
import { FaLinkedin } from "react-icons/fa6";
import { SiGithub } from "react-icons/si";
import { profile } from "@/data/profile";

const currentYear = new Date().getFullYear();

const socialIcons = {
  github: SiGithub,
  linkedin: FaLinkedin,
};

export function Footer() {
  return (
    <footer
      className="relative px-4 py-8 sm:px-6 lg:px-8"
      data-section="footer"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-5 border-t border-[#071528]/15 pt-6 text-center text-small text-[#071528] md:flex-row md:justify-between md:text-left">
        <p>&copy; {currentYear} Muhammad Husnain. All rights reserved.</p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          {profile.socials.map((social) => {
            const Icon = socialIcons[social.platform];

            return (
              <a
                aria-label={social.label}
                className="grid h-10 w-10 place-items-center rounded-full border border-[#071528]/15 bg-white/55 text-[#071528] shadow-inset backdrop-blur transition-colors hover:border-accent hover:text-accent focus-ring"
                data-cursor="hover"
                href={social.href}
                key={social.platform}
                rel="noreferrer"
                target="_blank"
              >
                <Icon aria-hidden="true" className="h-4 w-4" />
              </a>
            );
          })}
          <a
            aria-label={`Email ${profile.name}`}
            className="grid h-10 w-10 place-items-center rounded-full border border-[#071528]/15 bg-white/55 text-[#071528] shadow-inset backdrop-blur transition-colors hover:border-accent hover:text-accent focus-ring"
            data-cursor="hover"
            href={`mailto:${profile.contact.email}`}
          >
            <Mail aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
