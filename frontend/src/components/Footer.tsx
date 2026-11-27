import { readContent } from "@/lib/db";

export function Footer() {
  const { personalInfo } = readContent();

  return (
    <footer className="border-t border-hairline mt-auto px-6">
      <div className="max-w-6xl mx-auto py-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <p className="font-display text-2xl">{personalInfo.name}</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
          <li>
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
              GitHub
            </a>
          </li>
          <li>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
              LinkedIn
            </a>
          </li>
          <li>
            <a href={`mailto:${personalInfo.email}`} className="hover:text-accent transition-colors">
              Email
            </a>
          </li>
        </ul>
        <p className="text-sm text-subtle">{personalInfo.location}</p>
      </div>
    </footer>
  );
}
