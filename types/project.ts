export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  summary: string;
  description: string;
  highlights: string[];
  year: string | null;
  role: string;
  technologies: string[];
  links: ProjectLink[];
  featured: boolean | null;
  image: string;
  imageAlt: string;
  imageQuery: string;
  blurDataURL: string;
  media: string[];
  liveUrl?: string;
}
