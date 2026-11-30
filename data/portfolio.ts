export interface FlagshipProject {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  tags: string[];
  href: string;
  tone: "cyan" | "amber" | "coral" | "green" | "blue" | "teal";
  icon: "map" | "building" | "bot" | "truck" | "heart" | "users" | "message";
  image: string;
  imageAlt: string;
}

export const flagshipProjects: FlagshipProject[] = [
  {
    id: "tamannamap",
    name: "TamannaMap",
    category: "Real Estate · PropTech",
    tagline: "Map-first property search for UAE agencies.",
    description:
      "A production real-estate platform where agents explore developments on an interactive map with live filters, assemble client-ready unit catalogues, generate branded vouchers in one click, and coordinate property tours — all within a single workspace that replaced four disconnected tools.",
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
    tagline: "Unified project lifecycle for construction teams.",
    description:
      "A role-aware SaaS workspace connecting preconstruction bids, field execution, RFIs, cost controls, and compliance into one evidence-linked operating record — eliminating the spreadsheet sprawl that slows down construction project delivery.",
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
    tagline: "AI-powered guest messaging for rental hosts.",
    description:
      "An AI co-pilot trained on each host's property details, FAQs, and tone of voice. Drafts instant, personalised replies to repetitive guest questions — check-in, Wi-Fi, local tips — automating ~90% of messages while keeping every reply reviewable before it sends.",
    tags: ["AI Messaging", "Guest Experience", "Multi-Listing", "24/7 Automation"],
    href: "https://demowebsitesuperhost.framer.website/",
    tone: "coral",
    icon: "bot",
    image: "/projects/superhost-ai.webp",
    imageAlt: "Superhost AI guest messaging assistant interface on a phone",
  },
  {
    id: "dispatchtrack",
    name: "DispatchTrack",
    category: "Logistics · SaaS",
    tagline: "AI-powered last-mile delivery and route optimization.",
    description:
      "An enterprise SaaS platform for last-mile delivery optimization — AI-driven route planning, real-time fleet tracking, automated customer notifications, proof of delivery, and mobile driver apps. Improves ETA accuracy, reduces delivery costs, and streamlines operations from dispatch to doorstep.",
    tags: ["React", "Node.js", "AWS CodeDeploy", "PostgreSQL", "Google Maps API"],
    href: "https://dispatchtrack.com",
    tone: "green",
    icon: "truck",
    image: "/projects/dispatchtrack.webp",
    imageAlt: "DispatchTrack logistics dashboard with route map and delivery updates",
  },
  {
    id: "openmrs",
    name: "OpenMRS",
    category: "Healthcare · EMR",
    tagline: "Open-source medical record system for healthcare operations.",
    description:
      "An open-source Java EMR platform for managing patient records, clinical workflows, and healthcare data exchange. Built REST/FHIR APIs, HL7 messaging, optimized database schemas, implemented role-based security, and deployed scalable, modular EMR environments for secure, interoperable healthcare operations.",
    tags: ["React", "NestJS", "MySQL", "Docker", "JavaScript"],
    href: "https://openmrs.org",
    tone: "blue",
    icon: "heart",
    image: "/projects/openmrs.webp",
    imageAlt: "OpenMRS healthcare dashboard with patient stats and clinical analytics",
  },
  {
    id: "civicrm",
    name: "CiviCRM",
    category: "Non-Profit · CRM",
    tagline: "Constituent relationship management for non-profits.",
    description:
      "An open-source CRM for non-profits and membership organizations to manage contacts, fundraising, events, and communications. Configured CMS integrations with WordPress and Drupal, customized data models, integrated APIs, and optimized databases for scalable, reliable CRM operations.",
    tags: ["JavaScript", "PHP", "MySQL", "Docker", "WordPress"],
    href: "https://civicrm.org",
    tone: "teal",
    icon: "users",
    image: "/projects/civicrm.webp",
    imageAlt: "CiviCRM donor management and event management dashboard",
  },
  {
    id: "fleep",
    name: "Fleep",
    category: "Collaboration · SaaS",
    tagline: "Unified team messaging and collaboration platform.",
    description:
      "A cloud-based SaaS platform combining real-time chat, file sharing, task management, and email integration in a single workspace. Developed real-time messaging, responsive UI, database schemas, file/task/email features, and containerized deployments for a secure, scalable, unified communication platform.",
    tags: ["Node.js", "Next.js", "PostgreSQL", "WebSockets", "Docker"],
    href: "https://fleep.io",
    tone: "blue",
    icon: "message",
    image: "/projects/fleep.webp",
    imageAlt: "Fleep team messaging platform with chat, tasks, and file browser",
  },
];
