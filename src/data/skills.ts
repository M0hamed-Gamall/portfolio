export interface SkillCategory {
  title: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend Development",
    skills: ["React", "Next.js", "Tailwind CSS", "Vite", "React Router", "TanStack Query"],
  },
  {
    title: "Backend Development",
    skills: ["Node.js", "TypeScript", "NestJS", "Express.js", "REST APIs", "WebSockets", "JWT Auth"],
  },
  {
    title: "Databases",
    skills: ["PostgreSQL", "TypeORM"],
  },
  {
    title: "DevOps & Systems",
    skills: ["Docker", "CI/CD", "GitHub Actions", "Git", "Azure", "Render"],
  },
];
