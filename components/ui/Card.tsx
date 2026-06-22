import type { HTMLAttributes } from "react";
import { cx } from "@/lib/utils";

export type CardProps = HTMLAttributes<HTMLDivElement>;

export function Card({ className, ...props }: CardProps) {
  return (
    <div
      className={cx(
        "surface-panel transition-[background-color,border-color,box-shadow] hover:border-accent/45 hover:bg-surface-hover hover:shadow-glow",
        className
      )}
      {...props}
    />
  );
}
