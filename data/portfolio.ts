export interface FlagshipProject {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  tags: string[];
  href: string;
  tone: "cyan" | "amber" | "coral";
  icon: "map" | "building" | "bot";
  image: string;
  imageAlt: string;
}

export const flagshipProjects: FlagshipProject[] = [
  {
    id: "tamannamap",
    name: "TamannaMap",
    category: "Real Estate · PropTech",
    tagline: "The smarter way to explore UAE property.",
    description:
      "A live, map-based real-estate platform for UAE agencies: agents search developments on an interactive map with real-time filters, build client-specific catalogues of saved units, generate branded, ready-to-send vouchers in one click, and message and schedule property tours without leaving the platform.",
    tags: ["React", "Mapbox GL", "Zustand", "TanStack Query", "JWT Auth"],
    href: "https://tamannamap.com",
    tone: "cyan",
    icon: "map",
    image: "/projects/tamannamap.webp",
    imageAlt: "TamannaMap live map-based UAE property search interface",
  },
  {
    id: "ezelogs",
    name: "Ezelogs",
    category: "Construction Tech · SaaS",
    tagline: "Construction industry intelligence infrastructure.",
    description:
      "A governed, role-aware workspace that connects a construction project's full lifecycle — preconstruction bids, field execution, RFIs and submittals, cost and schedule controls, and compliance — into one evidence-linked operating record instead of scattered tools and spreadsheets.",
    tags: [
      "Project Lifecycle",
      "Field Operations",
      "Cost Controls",
      "Compliance",
      "Role-Based Access",
    ],
    href: "https://ezelogs.com",
    tone: "amber",
    icon: "building",
    image: "/projects/ezelogs.webp",
    imageAlt: "Ezelogs construction project dashboard with schedule and RFIs",
  },
  {
    id: "superhost-ai",
    name: "Superhost AI",
    category: "AI SaaS · Hospitality",
    tagline: "Smart guest messaging & dynamic pricing assistant.",
    description:
      "An AI co-pilot for Airbnb and short-term rental hosts, trained on each host's property details, FAQs, and tone of voice. It drafts instant, personalized replies to the repetitive guest questions that eat up a host's day — check-in times, Wi-Fi, local tips — automating roughly 90% of messages while keeping every reply reviewable before it sends.",
    tags: ["AI Messaging", "Guest Experience", "Multi-Listing", "24/7 Automation"],
    href: "https://demowebsitesuperhost.framer.website/",
    tone: "coral",
    icon: "bot",
    image: "/projects/superhost-ai.webp",
    imageAlt: "Superhost AI guest messaging assistant interface on a phone",
  },
];
