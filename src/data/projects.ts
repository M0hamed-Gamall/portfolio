export interface Project {
  name: string;
  description: string;
  url: string;
  technologies?: string[];
  tag?: string;
}

export const projects: Project[] = [
  {
    name: "Genlean",
    description:
      "An open-source GitHub organization dedicated to collaborative learning and knowledge sharing in software development.",
    url: "https://github.com/Gen-Learn",
    tag: "Organization",
  },
];
