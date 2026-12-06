import Section from "../components/Section";
import { LocationIcon } from "../components/icons";
import { personalInfo } from "../data/personal";

export default function About() {
  return (
    <Section id="about">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-2xl sm:text-3xl font-bold mb-2">
          About <span className="text-accent">Me</span>
        </h2>
        <div className="w-12 h-0.5 bg-accent mb-8" />

        <div className="grid md:grid-cols-5 gap-12">
          <div className="md:col-span-3 space-y-5 text-text-secondary leading-relaxed">
            <p>
              I'm a Software Engineer and a Computer & Control Systems Engineering
              graduate from the Faculty of Engineering, Mansoura University. I'm
              passionate about building robust, scalable web applications and
              APIs that solve real problems.
            </p>
            <p>
              My core technologies include Node.js, Express.js, and NestJS for
              building RESTful services and Next.js for the front end, with
              TypeScript as my language of choice for writing clean, maintainable
              code. I work with PostgreSQL and MongoDB for data persistence, and
              I'm comfortable with Docker, GitHub Actions, Git, Linux, Azure, and
              AWS for deployment and infrastructure.
            </p>
            <p>
              I'm currently seeking Software Engineer opportunities, including
              junior and internship roles, where I can contribute to meaningful
              projects and continue growing as an engineer.
            </p>
          </div>

          <div className="md:col-span-2 space-y-4">
            <div className="bg-bg-card border border-border rounded-lg p-5">
              <div className="space-y-3">
                <div>
                  <span className="text-text-muted text-xs uppercase tracking-wider">Name</span>
                  <p className="text-text-primary mt-0.5">{personalInfo.name}</p>
                </div>
                <div>
                  <span className="text-text-muted text-xs uppercase tracking-wider">Email</span>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="text-accent hover:underline mt-0.5 block"
                  >
                    {personalInfo.email}
                  </a>
                </div>
                <div>
                  <span className="text-text-muted text-xs uppercase tracking-wider">Location</span>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <LocationIcon className="w-4 h-4 text-text-muted" />
                    <span>{personalInfo.location}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
