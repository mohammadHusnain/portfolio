import { skills } from "@/data/skills";

function normalize(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

const explicitAliases: Record<string, string> = {
  aws: "Cloud",
  aiinterviews: "Sparkles",
  cvanalysis: "ScanSearch",
  django: "Network",
  djangorestframework: "Network",
  express: "SiExpress",
  googlemapsapi: "SiGooglemaps",
  jwt: "SiJsonwebtokens",
  mongoose: "SiMongoose",
  nodejs: "SiNodedotjs",
  nextjs: "SiNextdotjs",
  postgresql: "Database",
  rbac: "ShieldCheck",
  react: "SiReact",
  restapi: "Network",
  socketio: "SiSocketdotio",
  stripe: "SiStripe",
  talentcommunities: "UsersRound",
  typescript: "SiTypescript",
};

const skillIconMap = new Map<string, string>();

skills.forEach((group) => {
  group.skills.forEach((skill) => {
    const normalizedName = normalize(skill.name);

    skillIconMap.set(normalizedName, skill.icon);

    if (normalizedName.endsWith("js")) {
      skillIconMap.set(normalizedName.slice(0, -2), skill.icon);
    }
  });
});

export function getProjectTagIcon(tag: string): string | null {
  const normalizedTag = normalize(tag);

  return (
    explicitAliases[normalizedTag] ?? skillIconMap.get(normalizedTag) ?? null
  );
}
