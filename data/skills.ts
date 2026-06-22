import type { SkillGroup } from "@/types";

export const skills: SkillGroup[] = [
  {
    category: "Frontend",
    skills: [
      { name: "React.js", icon: "SiReact", level: 85 },
      { name: "Next.js", icon: "SiNextdotjs", level: 84 },
      { name: "JavaScript (ES6+)", icon: "SiJavascript", level: 85 },
      { name: "TypeScript", icon: "SiTypescript", level: 82 },
      { name: "HTML5", icon: "SiHtml5", level: 84 },
      { name: "CSS3", icon: "SiCss", level: 82 },
      { name: "Tailwind CSS", icon: "SiTailwindcss", level: 83 },
      { name: "Shadcn UI", icon: "SiShadcnui", level: 78 },
      { name: "Responsive Design", icon: "MonitorSmartphone", level: 84 },
      { name: "WCAG Accessibility", icon: "Accessibility", level: 76 },
    ],
  },
  {
    category: "Backend",
    skills: [
      { name: "Node.js", icon: "SiNodedotjs", level: 84 },
      { name: "Express.js", icon: "SiExpress", level: 83 },
      { name: "REST API Design", icon: "Network", level: 82 },
      { name: "JWT Authentication", icon: "SiJsonwebtokens", level: 80 },
      { name: "Zod Validation", icon: "SiZod", level: 79 },
      { name: "Socket.io", icon: "SiSocketdotio", level: 78 },
      { name: "Middleware Architecture", icon: "Layers", level: 80 },
      { name: "MVC Pattern", icon: "Workflow", level: 79 },
    ],
  },
  {
    category: "Databases",
    skills: [
      { name: "MongoDB", icon: "SiMongodb", level: 83 },
      { name: "MongoDB Atlas", icon: "SiMongodb", level: 81 },
      { name: "Mongoose ODM", icon: "SiMongoose", level: 80 },
      { name: "MySQL", icon: "SiMysql", level: 76 },
      { name: "Schema Design", icon: "Database", level: 78 },
      { name: "Query Optimisation", icon: "Gauge", level: 75 },
      { name: "Indexing", icon: "Search", level: 74 },
    ],
  },
  {
    category: "Cloud & DevOps",
    skills: [
      {
        name: "AWS",
        icon: "Cloud",
        level: 77,
      },
      { name: "Git", icon: "SiGit", level: 82 },
      { name: "GitHub Actions", icon: "SiGithubactions", level: 76 },
      { name: "CI/CD", icon: "Workflow", level: 75 },
      { name: "Docker", icon: "SiDocker", level: 72 },
      { name: "PM2", icon: "SiPm2", level: 74 },
      { name: "Postman", icon: "SiPostman", level: 82 },
      { name: "Nginx", icon: "SiNginx", level: 73 },
    ],
  },
  {
    category: "Integrations",
    skills: [
      { name: "Stripe Payments", icon: "SiStripe", level: 78 },
      { name: "Google Maps API", icon: "SiGooglemaps", level: 77 },
      { name: "CORS", icon: "ShieldCheck", level: 80 },
      { name: "Rate Limiting", icon: "Gauge", level: 75 },
      { name: "dotenv", icon: "SiDotenv", level: 81 },
    ],
  },
];
