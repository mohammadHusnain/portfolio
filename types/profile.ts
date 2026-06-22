export type SocialPlatform = "linkedin" | "github";

export interface SocialLink {
  label: string;
  href: string;
  platform: SocialPlatform;
}

export interface ContactInfo {
  email: string;
  phone: string;
  location: string;
  availability: string | null;
  formEndpointEnvKey: string;
}

export interface Profile {
  name: string;
  title: string;
  photo: string;
  summary: string;
  aboutSummary: string;
  socials: SocialLink[];
  contact: ContactInfo;
}
