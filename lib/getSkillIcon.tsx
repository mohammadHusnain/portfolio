import type { ComponentType } from "react";
import type { IconBaseProps } from "react-icons";
import {
  SiCss,
  SiDocker,
  SiDotenv,
  SiExpress,
  SiGit,
  SiGithubactions,
  SiGooglemaps,
  SiHtml5,
  SiJavascript,
  SiJsonwebtokens,
  SiMongodb,
  SiMongoose,
  SiMysql,
  SiNextdotjs,
  SiNginx,
  SiNodedotjs,
  SiPm2,
  SiPostman,
  SiReact,
  SiShadcnui,
  SiSocketdotio,
  SiStripe,
  SiTailwindcss,
  SiTypescript,
  SiZod,
} from "react-icons/si";
import {
  Accessibility,
  BrainCircuit,
  Cloud,
  Code2,
  Database,
  Gauge,
  Layers,
  MonitorSmartphone,
  Network,
  ScanSearch,
  Search,
  Server,
  ShieldCheck,
  Sparkles,
  UsersRound,
  Workflow,
} from "lucide-react";

type ResolvedIconProps = {
  "aria-hidden"?: boolean | "true" | "false";
  className?: string;
  focusable?: boolean | "true" | "false";
};

type SkillIconComponent = ComponentType<ResolvedIconProps>;

const iconMap: Record<string, ComponentType<IconBaseProps> | SkillIconComponent> = {
  Accessibility,
  BrainCircuit,
  Cloud,
  Code2,
  Database,
  Gauge,
  Layers,
  MonitorSmartphone,
  Network,
  ScanSearch,
  Search,
  Server,
  ShieldCheck,
  SiCss,
  SiDocker,
  SiDotenv,
  SiExpress,
  SiGit,
  SiGithubactions,
  SiGooglemaps,
  SiHtml5,
  SiJavascript,
  SiJsonwebtokens,
  SiMongodb,
  SiMongoose,
  SiMysql,
  SiNextdotjs,
  SiNginx,
  SiNodedotjs,
  SiPm2,
  SiPostman,
  SiReact,
  SiShadcnui,
  SiSocketdotio,
  SiStripe,
  SiTailwindcss,
  SiTypescript,
  SiZod,
  Sparkles,
  UsersRound,
  Workflow,
};

export function getSkillIcon(icon: string): SkillIconComponent {
  return (iconMap[icon] as SkillIconComponent | undefined) ?? (Code2 as SkillIconComponent);
}

interface SkillIconProps {
  className?: string;
  icon: string;
}

export function SkillIcon({ className, icon }: SkillIconProps) {
  const Icon = getSkillIcon(icon);

  return <Icon aria-hidden={true} className={className} focusable="false" />;
}
