import type { Profile } from "@/types";

export const profile: Profile = {
  name: "Muhammad Husnain",
  title:
    "Full Stack Engineer (React.js | Next.js | Node.js | Express.js | MongoDB | AWS)",
  photo: "/images/profile/husnain-hd.png",
  summary:
    "Results-driven Full Stack Engineer with hands-on industry experience designing, building, and deploying end-to-end web applications. Proficient across React.js, Next.js, Node.js, Express.js, MongoDB, with cloud deployment on AWS (EC2, S3, CloudFront, Elastic Beanstalk). Delivered measurable performance improvements, REST API integrations, and reusable component systems in Agile environments.",
  aboutSummary:
    "I turn product requirements into dependable web platforms, from polished interfaces to APIs and cloud-ready releases. I focus on maintainable architecture, clear collaboration, and performance work that keeps applications fast as they grow.",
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
