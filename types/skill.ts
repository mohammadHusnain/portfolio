export interface Skill {
  name: string;
  icon: string;
  level: number;
}

export interface SkillGroup {
  category: string;
  skills: Skill[];
}
