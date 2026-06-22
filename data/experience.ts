import type { Experience } from "@/types";

export const experience: Experience[] = [
  {
    id: "bugmonks-full-stack-developer",
    company: "BugMonks",
    role: "Full Stack Developer",
    location: "Lahore, PK",
    startDate: "Sep 2025",
    endDate: "Present",
    summary: null,
    achievements: [
      "Engineered and deployed full-stack features using React.js + Node.js + MongoDB; built a reusable TypeScript component library adopted across 3 production modules, reducing feature delivery time by 20% and eliminating ~30% redundant UI code.",
      "Designed and integrated RESTful APIs with Express.js, enforced request validation via Zod schema middleware, and secured endpoints with JWT authentication, reducing auth-related bugs to zero.",
      "Participated in daily Agile standups, sprint planning, and peer code reviews; maintained 100% on-time sprint delivery across all development cycles.",
    ],
    technologies: [
      "React.js",
      "Node.js",
      "MongoDB",
      "TypeScript",
      "Express.js",
      "Zod",
      "JWT",
    ],
    url: null,
  },
  {
    id: "adam-technologies-junior-full-stack-developer",
    company: "Adam Technologies",
    role: "Junior Full Stack Developer",
    location: "Lahore, PK",
    startDate: "May 2024",
    endDate: "Sep 2024",
    summary: null,
    achievements: [
      "Shipped 5+ production web applications end-to-end: responsive React.js frontends, Node.js/Express.js backends, MongoDB; improved Lighthouse scores by 18% via code-splitting, lazy-loading, and asset optimisation.",
      "Developed and maintained RESTful APIs and integrated third-party services (payment gateways, mapping APIs); boosted user engagement by 15% through accessible UI patterns and seamless backend integration.",
    ],
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Lighthouse",
      "Payment gateways",
      "Mapping APIs",
    ],
    url: null,
  },
];
