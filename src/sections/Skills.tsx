import Section from "../components/Section";
import { skillCategories } from "../data/skills";
import { CodeIcon, ServerIcon, DatabaseIcon, CloudIcon } from "../components/icons";

const categoryIcons = [CodeIcon, ServerIcon, DatabaseIcon, CloudIcon];

export default function Skills() {
  return (
    <Section id="skills">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-2xl sm:text-3xl font-bold mb-2">
          Technical <span className="text-accent">Skills</span>
        </h2>
        <div className="w-12 h-0.5 bg-accent mb-8" />

        <div className="grid sm:grid-cols-2 gap-6">
          {skillCategories.map((category, i) => {
            const Icon = categoryIcons[i];
            return (
              <div
                key={category.title}
                className="bg-bg-card border border-border rounded-lg p-6 hover:border-border-hover transition-colors"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="p-2.5 bg-accent/10 rounded-md">
                    <Icon className="w-5 h-5 text-accent" />
                  </div>
                  <h3 className="text-lg font-semibold">{category.title}</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 text-sm text-text-secondary bg-bg-secondary border border-border rounded-md hover:border-accent/40 hover:text-accent transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
