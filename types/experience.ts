export interface Experience {
  id: string;
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string | null;
  summary: string | null;
  achievements: string[];
  technologies: string[];
  url: string | null;
}
