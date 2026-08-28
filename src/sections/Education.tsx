import Section from "../components/Section";
import { education } from "../data/education";
import { GraduationIcon } from "../components/icons";

export default function Education() {
  return (
    <Section id="education">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-2xl sm:text-3xl font-bold mb-2">
          <span className="text-accent">Education</span>
        </h2>
        <div className="w-12 h-0.5 bg-accent mb-8" />

        <div className="max-w-2xl">
          <div className="bg-bg-card border border-border rounded-lg p-6 hover:border-border-hover transition-colors">
            <div className="flex items-start gap-4">
              <div className="p-2.5 bg-accent/10 rounded-md mt-0.5 shrink-0">
                <GraduationIcon className="w-5 h-5 text-accent" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">{education.institution}</h3>
                <p className="text-text-secondary mt-1">{education.degree}</p>
                <div className="flex flex-wrap items-center gap-4 mt-3 text-sm">
                  <span className="text-text-muted font-mono">{education.period}</span>
                  <span className="text-text-muted">·</span>
                  <span className="text-accent font-medium">Grade: {education.grade}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
