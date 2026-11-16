import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { about, experience, languages, skills } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "About",
  description: "Backend and cloud engineering, education, and experience of Daniil Komov.",
};

const skillGroups = [
  { label: "Frontend", items: skills.frontend },
  { label: "Backend", items: skills.backend },
  { label: "Cloud and DevOps", items: skills.devops },
  { label: "Tools", items: skills.tools },
];

export default function AboutPage() {
  const [lede, ...rest] = about.description.split("\n\n");

  return (
    <>
      <PageHeader label="About" title="About" lede={lede} />

      <section className="px-6 pb-24">
        <div className="max-w-6xl mx-auto grid gap-16 lg:grid-cols-[1fr_1.4fr]">
          <div className="space-y-5 text-muted leading-relaxed text-pretty">
            {rest.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <ol className="border-t border-hairline">
            {about.focus.map((item, index) => (
              <li key={item.title} className="grid grid-cols-[3rem_1fr] border-b border-hairline py-7">
                <span className="text-sm tabular-nums text-subtle pt-2">0{index + 1}</span>
                <div>
                  <h2 className="font-display text-3xl lg:text-4xl tracking-tight">{item.title}</h2>
                  <p className="mt-2 text-muted leading-relaxed">{item.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-6 py-24 bg-surface">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-xs font-medium uppercase tracking-[0.22em] text-accent">Experience</h2>
          <div className="mt-10 border-t border-hairline">
            {experience.map((job) => (
              <article key={job.id} className="grid md:grid-cols-[14rem_1fr] gap-4 md:gap-12 border-b border-hairline py-10">
                <div>
                  <p className="text-sm text-muted">{job.period}</p>
                  <p className="text-sm text-subtle mt-1">{job.location}</p>
                </div>
                <div>
                  <h3 className="font-display text-3xl tracking-tight">{job.role}</h3>
                  <p className="text-accent text-sm mt-2">{job.company}</p>
                  <ul className="mt-6 space-y-3 text-muted">
                    {job.description.map((line) => (
                      <li key={line} className="leading-relaxed pl-4 border-l-2 border-hairline">
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          <h2 className="text-xs font-medium uppercase tracking-[0.22em] text-accent mt-24">Education</h2>
          <dl className="mt-10 border-t border-hairline">
            {about.education.map((edu) => (
              <div key={edu.degree} className="grid md:grid-cols-[14rem_1fr] gap-2 md:gap-12 border-b border-hairline py-8">
                <dt className="text-sm text-muted">{edu.year}</dt>
                <dd>
                  <p className="font-display text-3xl tracking-tight">{edu.degree}</p>
                  <p className="text-muted mt-2">{edu.school}</p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-xs font-medium uppercase tracking-[0.22em] text-accent">Skills</h2>
          <dl className="mt-10 border-t border-hairline">
            {skillGroups.map((group) => (
              <div key={group.label} className="grid md:grid-cols-[14rem_1fr] gap-2 md:gap-12 border-b border-hairline py-6">
                <dt className="text-sm font-medium uppercase tracking-wider text-subtle pt-1">{group.label}</dt>
                <dd className="text-lg leading-relaxed">{group.items.join(", ")}</dd>
              </div>
            ))}
            <div className="grid md:grid-cols-[14rem_1fr] gap-2 md:gap-12 border-b border-hairline py-6">
              <dt className="text-sm font-medium uppercase tracking-wider text-subtle pt-1">Languages</dt>
              <dd className="text-lg leading-relaxed">
                {languages.map((lang) => `${lang.name} (${lang.level})`).join(", ")}
              </dd>
            </div>
          </dl>
        </div>
      </section>
    </>
  );
}
