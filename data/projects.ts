import type { Project } from "@/types";

const cyanBlur =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0nMTYnIGhlaWdodD0nMTAnIHZpZXdCb3g9JzAgMCAxNiAxMCcgeG1sbnM9J2h0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnJz48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9J2cnIHgxPScwJyB4Mj0nMScgeTE9JzAnIHkyPScxJz48c3RvcCBzdG9wLWNvbG9yPScjMDIwNzEzJy8+PHN0b3Agb2Zmc2V0PScuNTUnIHN0b3AtY29sb3I9JyMwNzI0NDAnLz48c3RvcCBvZmZzZXQ9JzEnIHN0b3AtY29sb3I9JyMzOEJERjgnLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cmVjdCB3aWR0aD0nMTYnIGhlaWdodD0nMTAnIGZpbGw9J3VybCgjZyknLz48L3N2Zz4=";

const coralBlur =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0nMTYnIGhlaWdodD0nMTAnIHZpZXdCb3g9JzAgMCAxNiAxMCcgeG1sbnM9J2h0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnJz48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9J2cnIHgxPScwJyB4Mj0nMScgeTE9JzAnIHkyPScxJz48c3RvcCBzdG9wLWNvbG9yPScjMDIwNzEzJy8+PHN0b3Agb2Zmc2V0PScuNTUnIHN0b3AtY29sb3I9JyMxZjE1MzAnLz48c3RvcCBvZmZzZXQ9JzEnIHN0b3AtY29sb3I9JyNGQjcxODUnLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cmVjdCB3aWR0aD0nMTYnIGhlaWdodD0nMTAnIGZpbGw9J3VybCgjZyknLz48L3N2Zz4=";

const amberBlur =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0nMTYnIGhlaWdodD0nMTAnIHZpZXdCb3g9JzAgMCAxNiAxMCcgeG1sbnM9J2h0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnJz48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9J2cnIHgxPScwJyB4Mj0nMScgeTE9JzAnIHkyPScxJz48c3RvcCBzdG9wLWNvbG9yPScjMDIwNzEzJy8+PHN0b3Agb2Zmc2V0PScuNTUnIHN0b3AtY29sb3I9JyMyMzFiMGInLz48c3RvcCBvZmZzZXQ9JzEnIHN0b3AtY29sb3I9JyNGREJBNzQnLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cmVjdCB3aWR0aD0nMTYnIGhlaWdodD0nMTAnIGZpbGw9J3VybCgjZyknLz48L3N2Zz4=";

export const projects: Project[] = [
  {
    id: "dispatchtrack",
    title: "DISPATCHTRACK",
    slug: "dispatchtrack",
    summary: "AI-Powered Last-Mile Delivery & Logistics Platform",
    role: "Full Stack SaaS Engineer",
    description:
      "An enterprise SaaS platform for last-mile delivery optimization — AI-driven route planning, real-time fleet tracking via Google Maps API, automated customer notifications, proof of delivery, and mobile driver apps. Built with Node.js, React, PostgreSQL, and deployed with AWS CodeDeploy.",
    highlights: [
      "Built real-time fleet tracking with Google Maps API and automated route optimization reducing delivery costs and improving ETA accuracy.",
    ],
    year: null,
    technologies: [
      "React",
      "Node.js",
      "AWS CodeDeploy",
      "PostgreSQL",
      "Google Maps API",
    ],
    links: [
      {
        label: "Live Preview",
        href: "https://dispatchtrack.com",
      },
    ],
    liveUrl: "https://dispatchtrack.com",
    featured: true,
    image: "/projects/dispatchtrack.webp",
    imageAlt: "DispatchTrack logistics dashboard with route map and delivery updates",
    imageQuery: "logistics delivery tracking dashboard map",
    blurDataURL: cyanBlur,
    media: [],
  },
  {
    id: "openmrs",
    title: "OPENMRS",
    slug: "openmrs",
    summary: "Open-Source Medical Record System",
    role: "Full Stack SaaS Engineer",
    description:
      "An open-source Java EMR platform for managing patient records, clinical workflows, and healthcare data exchange. Developed backend services, REST/FHIR APIs, HL7 messaging, optimized schemas, implemented role-based security, and deployed scalable, modular EMR environments.",
    highlights: [
      "Developed REST/FHIR APIs and HL7 messaging for interoperable healthcare data exchange with role-based security across modular EMR environments.",
    ],
    year: null,
    technologies: [
      "React",
      "NestJS",
      "MySQL",
      "Docker",
      "JavaScript",
    ],
    links: [
      {
        label: "Live Preview",
        href: "https://openmrs.org",
      },
    ],
    liveUrl: "https://openmrs.org",
    featured: true,
    image: "/projects/openmrs.webp",
    imageAlt: "OpenMRS healthcare dashboard with patient stats and clinical analytics",
    imageQuery: "healthcare emr dashboard patient records",
    blurDataURL: cyanBlur,
    media: [],
  },
  {
    id: "civicrm",
    title: "CIVICRM",
    slug: "civicrm",
    summary: "Constituent Relationship Management Platform",
    role: "Founding Engineer",
    description:
      "An open-source CRM for non-profits and membership organizations to manage contacts, fundraising, events, and communications. Configured CMS setups with WordPress and Drupal, customized data models, integrated APIs, and optimized databases for scalable CRM operations.",
    highlights: [
      "Configured CMS integrations, customized data models, and optimized MySQL databases for scalable, reliable non-profit CRM operations.",
    ],
    year: null,
    technologies: [
      "JavaScript",
      "PHP",
      "MySQL",
      "Docker",
      "WordPress",
    ],
    links: [
      {
        label: "Live Preview",
        href: "https://civicrm.org",
      },
    ],
    liveUrl: "https://civicrm.org",
    featured: true,
    image: "/projects/civicrm.webp",
    imageAlt: "CiviCRM donor management and event management dashboard",
    imageQuery: "crm nonprofit donor management dashboard",
    blurDataURL: amberBlur,
    media: [],
  },
  {
    id: "fleep",
    title: "FLEEP",
    slug: "fleep",
    summary: "Unified Team Messaging & Collaboration Platform",
    role: "Founding Engineer",
    description:
      "A cloud-based SaaS platform combining real-time chat, file sharing, task management, and email integration in a single workspace. Developed real-time messaging with WebSockets, responsive UI, database schemas, and containerized deployments.",
    highlights: [
      "Built real-time messaging with WebSockets, task management, file sharing, and email integration in a secure, scalable containerized platform.",
    ],
    year: null,
    technologies: [
      "Node.js",
      "Next.js",
      "PostgreSQL",
      "WebSockets",
      "Docker",
    ],
    links: [
      {
        label: "Live Preview",
        href: "https://fleep.io",
      },
    ],
    liveUrl: "https://fleep.io",
    featured: true,
    image: "/projects/fleep.webp",
    imageAlt: "Fleep team messaging platform with chat, tasks, and file browser",
    imageQuery: "team messaging collaboration platform chat",
    blurDataURL: cyanBlur,
    media: [],
  },
  {
    id: "intellihire",
    title: "INTELLIHIRE",
    slug: "intellihire",
    summary: "AI-powered interview, recruitment, and talent community platform",
    role: "FEATURED PROJECT",
    description:
      "AI-powered interview, recruitment, and talent community platform that helps users practice mock interviews with AI feedback while enabling companies to automate hiring, screen candidates, analyze CVs, conduct AI interviews, generate evaluation reports, and build targeted student/alumni talent communities.",
    highlights: [
      "Combines mock interview practice, CV screening, AI interview flows, evaluation reports, and targeted talent communities in one recruitment experience.",
    ],
    year: null,
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "AI Interviews",
      "CV Analysis",
      "Talent Communities",
    ],
    links: [
      {
        label: "Live Preview",
        href: "https://intelli-hire-fe.vercel.app/",
      },
      {
        label: "GitHub",
        href: "https://github.com/mohammadHusnain/IntelliHire-FE",
      },
    ],
    liveUrl: "https://intelli-hire-fe.vercel.app/",
    featured: true,
    // Illustrative Unsplash placeholder. Replace with real INTELLIHIRE product screenshots when the app is live/demoable.
    image:
      "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1800&q=90",
    imageAlt:
      "Illustrative AI recruiting workspace image used as a placeholder for the INTELLIHIRE platform",
    imageQuery: "ai recruitment interview platform dashboard dark",
    blurDataURL: cyanBlur,
    media: [
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=90",
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1800&q=90",
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1800&q=90",
    ],
  },
  {
    id: "rideora",
    title: "RIDEORA",
    slug: "rideora",
    summary: "Real-Time Ride-Hailing App",
    role: "Full Stack MERN",
    description:
      "React.js frontend with real-time Socket.io map tracking, Node.js/Express.js backend, MongoDB Atlas, Stripe payment integration, JWT auth, Google Maps API; deployed on AWS S3 + CloudFront + EC2 with Nginx.",
    highlights: [
      "Optimised state management and component memoisation (22% faster load); Stripe + JWT auth flows improved transaction reliability by 12%.",
    ],
    year: null,
    technologies: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Socket.io",
      "Stripe",
      "AWS",
      "Google Maps API",
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/mohammadHusnain/RIDEORA--Smart-Ride-Booking-App",
      },
    ],
    featured: false,
    // Illustrative Unsplash placeholder. Replace with real RIDEORA screenshots when the app is live/demoable.
    image:
      "https://images.unsplash.com/photo-1549924231-f129b911e442?auto=format&fit=crop&w=1600&q=90",
    imageAlt:
      "Illustrative city mobility image used as a placeholder for the RIDEORA ride-booking app",
    imageQuery: "ride hailing app dashboard map ui dark theme",
    blurDataURL: cyanBlur,
    media: [
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=90",
      "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1600&q=90",
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1600&q=90",
    ],
  },
  {
    id: "skillswap",
    title: "SKILLSWAP",
    slug: "skillswap",
    summary: "Peer-to-Peer Skill Exchange Platform",
    role: "MERN + Django",
    description:
      "Full-stack platform enabling users to list, browse, and swap skills peer-to-peer; React.js frontend with real-time messaging via Socket.io, Django REST Framework backend, PostgreSQL.",
    highlights: [
      "Designed RESTful API endpoints in Django with token-based auth and role-based access control.",
    ],
    year: null,
    technologies: [
      "React",
      "Django REST Framework",
      "PostgreSQL",
      "Socket.io",
      "JWT",
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/mohammadHusnain/SKILLSWAPP",
      },
    ],
    featured: false,
    // Illustrative Unsplash placeholder. Replace with real SKILLSWAP screenshots when the app is live/demoable.
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=90",
    imageAlt:
      "Illustrative collaboration image used as a placeholder for the SKILLSWAP peer-learning app",
    imageQuery: "peer to peer skill sharing community app ui",
    blurDataURL: coralBlur,
    media: [],
  },
  {
    id: "societrix",
    title: "SOCIETRIX",
    slug: "societrix",
    summary: "Society & Event Management Platform",
    role: "Full Stack MERN",
    description:
      "Multi-role platform with admin/member dashboards, RESTful API, MongoDB Atlas, structured Git workflow (feature branches, PRs, protected main); reduced admin overhead by 15% and approval cycle time by 2x.",
    highlights: [
      "Structured Express.js backend using MVC pattern with Mongoose schemas.",
    ],
    year: null,
    technologies: [
      "React",
      "Express",
      "MongoDB",
      "Mongoose",
      "REST API",
      "RBAC",
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/mohammadHusnain/Societrix",
      },
    ],
    featured: false,
    // Illustrative Unsplash placeholder. Replace with real SOCIETRIX screenshots when the app is live/demoable.
    image:
      "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1400&q=90",
    imageAlt:
      "Illustrative admin planning image used as a placeholder for the SOCIETRIX management app",
    imageQuery: "event management admin dashboard ui dark",
    blurDataURL: amberBlur,
    media: [],
  },
];
