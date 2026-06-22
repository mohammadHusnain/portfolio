import type { ButtonHTMLAttributes } from "react";
import { cx } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "ghost";

const baseButtonClassName =
  "inline-flex items-center justify-center gap-2 rounded-control px-5 py-3 text-small font-semibold uppercase shadow-inset backdrop-blur transition-[background-color,border-color,color,box-shadow,transform] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50";

const buttonVariants: Record<ButtonVariant, string> = {
  primary:
    "border border-accent bg-accent text-accent-foreground shadow-glow hover:-translate-y-0.5 hover:border-aqua hover:bg-aqua focus-visible:outline-accent",
  secondary:
    "border border-accent/50 bg-surface/45 text-foreground hover:-translate-y-0.5 hover:border-accent hover:bg-surface-hover/70 hover:shadow-glow focus-visible:outline-accent",
  ghost:
    "border border-transparent text-foreground hover:border-border hover:bg-surface/55 focus-visible:outline-accent",
};

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
};

export function buttonClassName(
  variant: ButtonVariant = "primary",
  className?: string
): string {
  return cx(baseButtonClassName, buttonVariants[variant], className);
}

export function Button({
  className,
  type = "button",
  variant = "primary",
  ...props
}: ButtonProps) {
  return (
    <button
      className={buttonClassName(variant, className)}
      data-cursor="hover"
      type={type}
      {...props}
    />
  );
}
