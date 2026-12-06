export interface SkillCategory {
  title: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Backend Development",
    skills: ["Node.js", "Express.js", "NestJS", "Next.js", "TypeScript", "JavaScript", "REST APIs"],
  },
  {
    title: "Databases",
    skills: ["PostgreSQL", "MongoDB", "TypeORM"],
  },
  {
    title: "DevOps & Systems",
    skills: ["Docker", "GitHub Actions", "Git", "Linux", "Azure", "AWS"],
  },
];
