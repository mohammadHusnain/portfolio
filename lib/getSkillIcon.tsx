import type { ComponentType } from "react";
import type { IconBaseProps } from "react-icons";
import * as SimpleIcons from "react-icons/si";
import { Code2 } from "lucide-react";
import * as LucideIcons from "lucide-react";

type ResolvedIconProps = {
  "aria-hidden"?: boolean | "true" | "false";
  className?: string;
  focusable?: boolean | "true" | "false";
};

type SkillIconComponent = ComponentType<ResolvedIconProps>;

const simpleIconMap = SimpleIcons as unknown as Record<
  string,
  ComponentType<IconBaseProps> | undefined
>;

const lucideIconMap = LucideIcons as unknown as Record<
  string,
  SkillIconComponent | undefined
>;

export function getSkillIcon(icon: string): SkillIconComponent {
  const simpleIcon = simpleIconMap[icon];

  if (simpleIcon) {
    return simpleIcon as SkillIconComponent;
  }

  return lucideIconMap[icon] ?? (Code2 as SkillIconComponent);
}

interface SkillIconProps {
  className?: string;
  icon: string;
}

export function SkillIcon({ className, icon }: SkillIconProps) {
  const Icon = getSkillIcon(icon);

  return <Icon aria-hidden={true} className={className} focusable="false" />;
}
