import type { Profile } from "@/types";

export const profile: Profile = {
  name: "Muhammad Husnain",
  title:
    "Product Engineer & Full-Stack Developer | React · Next.js · Node.js · AWS",
  photo: "/images/profile/husnain-hd.png",
  summary:
    "Product-minded Full Stack Engineer with 2+ years of professional experience shipping web platforms end-to-end — from product discovery and architecture through deployment and iteration. I bridge the gap between what users need and what the codebase delivers, working across React, Next.js, Node.js, and AWS to build systems that scale under real traffic and real deadlines.",
  aboutSummary:
    "I own features from product brief to production release. My work spans interactive map platforms, construction-tech SaaS, and AI-powered tools — always with a focus on measurable outcomes, clean architecture, and fast iteration cycles that keep teams shipping confidently.",
  socials: [
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/muhammad-husnain-195535263",
      platform: "linkedin",
    },
    {
      label: "GitHub",
      href: "https://github.com/mohammadhusnain",
      platform: "github",
    },
  ],
  contact: {
    email: "husnainbhinder682@gmail.com",
    phone: "0341-1222261",
    location: "Lahore, Pakistan",
    availability: null,
    formEndpointEnvKey: "CONTACT_FORM_ENDPOINT",
  },
};
