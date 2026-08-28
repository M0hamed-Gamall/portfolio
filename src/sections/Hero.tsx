import { personalInfo } from "../data/personal";
import { GithubIcon, LinkedInIcon, ArrowIcon } from "../components/icons";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center pt-16"
    >
      <div className="max-w-6xl mx-auto px-6 w-full">
        <div className="max-w-3xl">
          <p className="text-accent font-mono text-sm mb-4 tracking-wide">
            Hello, I'm
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-4">
            {personalInfo.name}
          </h1>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-text-secondary mb-6">
            {personalInfo.title}
          </h2>

          <p className="text-text-secondary text-lg leading-relaxed mb-8 max-w-xl">
            {personalInfo.description}
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 bg-accent hover:bg-accent-hover text-white font-medium rounded-md transition-colors"
            >
              View Projects
              <ArrowIcon className="w-4 h-4" />
            </a>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 border border-border hover:border-border-hover hover:bg-bg-card text-text-primary font-medium rounded-md transition-colors"
              aria-label="GitHub Profile"
            >
              <GithubIcon className="w-5 h-5" />
              GitHub
            </a>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 border border-border hover:border-border-hover hover:bg-bg-card text-text-primary font-medium rounded-md transition-colors"
              aria-label="LinkedIn Profile"
            >
              <LinkedInIcon className="w-5 h-5" />
              LinkedIn
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 border border-border hover:border-border-hover hover:bg-bg-card text-text-primary font-medium rounded-md transition-colors"
            >
              Contact Me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
