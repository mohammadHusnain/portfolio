import type { ElementType } from "react";
import { cx } from "@/lib/utils";

export type SplitHeadingAccentStyle =
  | "amber"
  | "gradient-amber-white"
  | "gradient-coral"
  | "gradient-cyan-purple"
  | "gradient-teal";

interface SplitHeadingProps {
  accent: string;
  accentStyle?: SplitHeadingAccentStyle;
  as?: ElementType;
  className?: string;
  lead?: string;
  tone?: "dark" | "light";
}

const accentClasses: Record<SplitHeadingAccentStyle, string> = {
  amber: "split-heading__accent--amber",
  "gradient-amber-white": "split-heading__accent--gradient-amber-white",
  "gradient-coral": "split-heading__accent--gradient-coral",
  "gradient-cyan-purple": "split-heading__accent--gradient-cyan-purple",
  "gradient-teal": "split-heading__accent--gradient-teal",
};

export function SplitHeading({
  accent,
  accentStyle = "amber",
  as: Tag = "h2",
  className,
  lead,
  tone = "light",
}: SplitHeadingProps) {
  return (
    <Tag
      className={cx(
        "section-heading split-heading",
        tone === "dark" && "split-heading--dark",
        className
      )}
    >
      {lead ? <span className="split-heading__lead font-serif italic">{lead}</span> : null}
      {accent ? (
        <span
          className={cx("split-heading__accent", accentClasses[accentStyle])}
        >
          {accent}
        </span>
      ) : null}
    </Tag>
  );
}
