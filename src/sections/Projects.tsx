import Section from "../components/Section";
import { projects } from "../data/projects";
import { GithubIcon, ExternalLinkIcon } from "../components/icons";

export default function Projects() {
  return (
    <Section id="projects">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-2xl sm:text-3xl font-bold mb-2">
          Projects & <span className="text-accent">Organizations</span>
        </h2>
        <div className="w-12 h-0.5 bg-accent mb-8" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.name}
              className="group bg-bg-card border border-border rounded-lg p-6 hover:border-border-hover transition-all hover:bg-bg-card-hover flex flex-col"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  {project.tag && (
                    <span className="inline-block text-xs font-medium text-accent bg-accent/10 px-2 py-0.5 rounded mb-2">
                      {project.tag}
                    </span>
                  )}
                  <h3 className="text-lg font-semibold">{project.name}</h3>
                </div>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-muted hover:text-accent transition-colors p-1"
                  aria-label={
                    project.kind === "live"
                      ? `${project.name} live site`
                      : `${project.name} on GitHub`
                  }
                >
                  {project.kind === "live" ? (
                    <ExternalLinkIcon className="w-5 h-5" />
                  ) : (
                    <GithubIcon className="w-5 h-5" />
                  )}
                </a>
              </div>

              <p className="text-text-secondary text-sm leading-relaxed mb-4 flex-1">
                {project.description}
              </p>

              {project.technologies && project.technologies.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs text-text-muted bg-bg-secondary px-2 py-1 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}

              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-accent hover:underline mt-auto"
              >
                {project.kind === "live" ? "View live site" : "View on GitHub"}
                <ExternalLinkIcon className="w-3.5 h-3.5" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
