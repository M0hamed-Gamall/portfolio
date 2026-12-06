import Section from "../components/Section";
import { personalInfo } from "../data/personal";
import { EmailIcon, PhoneIcon, GithubIcon, LinkedInIcon, CodeforcesIcon, ExternalLinkIcon } from "../components/icons";

const contactLinks = [
  {
    label: "Email",
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
    icon: EmailIcon,
    external: false,
  },
  {
    label: "Phone",
    value: personalInfo.phoneDisplay,
    href: `tel:${personalInfo.phone}`,
    icon: PhoneIcon,
    external: false,
  },
  {
    label: "GitHub",
    value: "M0hamed-Gamall",
    href: personalInfo.github,
    icon: GithubIcon,
    external: true,
  },
  {
    label: "LinkedIn",
    value: "m0hamed-gamall",
    href: personalInfo.linkedin,
    icon: LinkedInIcon,
    external: true,
  },
  {
    label: "Codeforces",
    value: "mohamed_Gamall",
    href: personalInfo.codeforces,
    icon: CodeforcesIcon,
    external: true,
  },
];

export default function Contact() {
  return (
    <Section id="contact">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-2xl sm:text-3xl font-bold mb-2">
          Get in <span className="text-accent">Touch</span>
        </h2>
        <div className="w-12 h-0.5 bg-accent mb-8" />

        <div className="max-w-2xl">
          <p className="text-text-secondary text-lg leading-relaxed mb-8">
            I'm open to Software Engineer opportunities, including junior and
            internship roles. Feel free to reach out through any of the channels
            below.
          </p>

          <div className="grid sm:grid-cols-2 gap-4">
            {contactLinks.map((link, index) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  className={`group flex items-center gap-4 bg-bg-card border border-border rounded-lg p-4 hover:border-border-hover transition-colors${
                    index === contactLinks.length - 1 && contactLinks.length % 2 === 1 ? " sm:col-span-2" : ""
                  }`}
                >
                  <div className="p-2.5 bg-accent/10 rounded-md shrink-0">
                    <Icon className="w-5 h-5 text-accent" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-text-muted text-xs uppercase tracking-wider">
                      {link.label}
                    </p>
                    <p className="text-text-primary text-sm truncate mt-0.5">
                      {link.value}
                    </p>
                  </div>
                  {link.external && (
                    <ExternalLinkIcon className="w-4 h-4 text-text-muted group-hover:text-accent transition-colors ml-auto shrink-0" />
                  )}
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </Section>
  );
}
