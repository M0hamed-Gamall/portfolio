export interface Project {
  name: string;
  description: string;
  url: string;
  technologies?: string[];
  tag?: string;
  /** "live" links to a running site; the default links to a GitHub page. */
  kind?: "live" | "github";
}

export const projects: Project[] = [
  {
    name: "Makani",
    description:
      "An online ordering platform for a local restaurant. Customers browse the menu and order for delivery with cash on payment, as guests or with an account, and staff manage incoming orders. Built end to end: the API, the database migrations, and a GitHub Actions pipeline that tests every change and deploys it.",
    url: "https://makani-web.onrender.com",
    technologies: ["Next.js", "Express.js", "PostgreSQL", "Docker", "GitHub Actions"],
    tag: "Web App",
    kind: "live",
  },
  {
    name: "GenLearn",
    description:
      "An AI-powered learning platform, and my graduation project. I built the backend: a NestJS API on PostgreSQL, file uploads straight to Azure Blob Storage through SAS URLs, background processing on Service Bus and Durable Functions, and Azure OpenAI behind the AI features.",
    url: "https://gen-learn-front-end.vercel.app",
    technologies: [
      "NestJS",
      "TypeScript",
      "PostgreSQL",
      "TypeORM",
      "Azure Blob Storage",
      "Service Bus",
      "Durable Functions",
      "Azure OpenAI",
    ],
    tag: "Graduation Project",
    kind: "live",
  },
  {
    name: "AI Agent Office",
    description:
      "A small browser-based virtual office where four AI agents (Manager, Researcher, Writer and Reviewer) each have a role and a desk, and work through a task together while you watch. Progress streams live over server-sent events, a human approval step sits before any action, and a budget guard caps model spend. Written in TypeScript on Node.",
    url: "https://github.com/M0hamed-Gamall/ai-agent-office",
    technologies: ["TypeScript", "Node.js", "Server-Sent Events", "LLM APIs"],
    tag: "AI Project",
    kind: "github",
  },
];
