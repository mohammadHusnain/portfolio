"use client";

import type { ComponentType } from "react";
import { Code2 } from "lucide-react";
import type { IconBaseProps } from "react-icons";
import { FaAws } from "react-icons/fa6";
import {
  SiClaude,
  SiCss,
  SiExpress,
  SiHtml5,
  SiJavascript,
  SiJsonwebtokens,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNginx,
  SiNodedotjs,
  SiOpenai,
  SiOpenapiinitiative,
  SiPostgresql,
  SiReact,
  SiSocketdotio,
  SiSqlite,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { SplitHeading } from "@/components/ui/SplitHeading";
import type { SplitHeadingAccentStyle } from "@/components/ui/SplitHeading";

type BrandIcon = ComponentType<IconBaseProps>;

interface StackItem {
  color: string;
  icon: BrandIcon;
  name: string;
}

interface StackGroup {
  accentStyle: SplitHeadingAccentStyle;
  items: StackItem[];
  title: string;
}

const stackGroups: StackGroup[] = [
  {
    accentStyle: "gradient-teal",
    title: "Frontend",
    items: [
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs, color: "#ffffff" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "Tailwind", icon: SiTailwindcss, color: "#38BDF8" },
      { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS3", icon: SiCss, color: "#663399" },
    ],
  },
  {
    accentStyle: "gradient-coral",
    title: "Backend",
    items: [
      { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
      { name: "Express.js", icon: SiExpress, color: "#ffffff" },
      { name: "REST APIs", icon: SiOpenapiinitiative, color: "#6BA539" },
      { name: "JWT", icon: SiJsonwebtokens, color: "#D63AFF" },
      { name: "Socket.io", icon: SiSocketdotio, color: "#ffffff" },
    ],
  },
  {
    accentStyle: "gradient-amber-white",
    title: "Databases",
    items: [
      { name: "MySQL", icon: SiMysql, color: "#4479A1" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "SQLite", icon: SiSqlite, color: "#003B57" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
    ],
  },
  {
    accentStyle: "gradient-cyan-purple",
    title: "Cloud",
    items: [
      { name: "AWS", icon: FaAws as BrandIcon, color: "#FF9900" },
      { name: "EC2", icon: FaAws as BrandIcon, color: "#FF9900" },
      { name: "S3", icon: FaAws as BrandIcon, color: "#569A31" },
      { name: "CloudFront", icon: FaAws as BrandIcon, color: "#8C4FFF" },
      { name: "Route53", icon: FaAws as BrandIcon, color: "#DD344C" },
      { name: "Nginx", icon: SiNginx, color: "#009639" },
    ],
  },
  {
    accentStyle: "amber",
    title: "AI Integrations",
    items: [
      { name: "ChatGPT", icon: SiOpenai, color: "#10A37F" },
      { name: "Claude", icon: SiClaude, color: "#D97757" },
      { name: "Cursor", icon: Code2 as BrandIcon, color: "#ffffff" },
      { name: "Codex", icon: SiOpenai, color: "#67E8F9" },
    ],
  },
];

function splitCategoryLabel(category: string) {
  const parts = category.split(" ");

  if (parts.length < 2) {
    return { accent: category, lead: "" };
  }

  return {
    accent: parts.at(-1) ?? category,
    lead: parts.slice(0, -1).join(" "),
  };
}

function StackCard({ item }: { item: StackItem }) {
  const Icon = item.icon;

  return (
    <article
      className="group relative grid min-h-28 place-items-center overflow-hidden rounded-panel bg-white/10 p-3 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_18px_44px_rgba(0,0,0,0.22)] backdrop-blur transition-[background-color,box-shadow,transform] duration-200 hover:bg-white/15 hover:shadow-[0_24px_70px_rgba(56,189,248,0.14),inset_0_1px_0_rgba(255,255,255,0.14)] hover:-translate-y-0.5 sm:min-h-32 sm:p-4"
      data-cursor="hover"
    >
      <Icon
        aria-hidden="true"
        className="relative z-10 h-9 w-9 drop-shadow-[0_0_18px_currentColor] sm:h-10 sm:w-10"
        color={item.color}
      />
      <span className="relative z-10 mt-2 block break-words text-small font-semibold text-foreground sm:mt-3">
        {item.name}
      </span>
    </article>
  );
}

function StackGroupSection({ group }: { group: StackGroup }) {
  const { accent, lead } = splitCategoryLabel(group.title);

  return (
    <section className="relative py-8 first:pt-0 sm:py-10">
      <div className="mx-auto mb-6 max-w-3xl text-center sm:mb-8">
        <SplitHeading
          accent={accent}
          accentStyle={group.accentStyle}
          as="h3"
          className="mx-auto text-h3"
          lead={lead}
        />
      </div>

      <div className="relative z-10 grid [grid-template-columns:repeat(auto-fit,minmax(min(100%,7.25rem),1fr))] gap-3 sm:gap-4">
        {group.items.map((item) => (
          <StackCard item={item} key={`${group.title}-${item.name}`} />
        ))}
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section
      className="section-pad scroll-mt-18"
      data-section="skills"
      id="skills"
    >
      <div className="portfolio-container relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <p className="section-kicker">SKILLS</p>
          <SplitHeading
            accent="Stack"
            accentStyle="gradient-cyan-purple"
            className="mx-auto"
            lead="Technical"
          />
        </div>

        <div className="mt-12 sm:mt-16">
          {stackGroups.map((group) => (
            <StackGroupSection group={group} key={group.title} />
          ))}
        </div>
      </div>
    </section>
  );
}
