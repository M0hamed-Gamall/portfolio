export interface SkillCategory {
  title: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Backend Development",
    skills: ["Node.js", "Express.js", "NestJS", "TypeScript", "JavaScript", "REST APIs"],
  },
  {
    title: "Databases",
    skills: ["PostgreSQL", "MongoDB"],
  },
  {
    title: "DevOps & Systems",
    skills: ["Docker", "Git", "Linux", "AWS"],
  },
];
