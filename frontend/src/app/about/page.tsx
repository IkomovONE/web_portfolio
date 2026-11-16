import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/PageHeader";
import { about, experience, languages, skills } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "About",
  description: "Backend, cloud and AI integration work, education and experience of Daniil Komov.",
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

      <section className="px-6 pb-20">
        <div className="max-w-6xl mx-auto grid gap-14 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <Image
              src="/images/avatar.png"
              alt="Daniil Komov"
              width={960}
              height={874}
              sizes="(min-width: 1024px) 14rem, 11rem"
              className="w-44 lg:w-56 h-auto mb-10"
            />
            <div className="space-y-4 text-muted leading-relaxed text-pretty">
              {rest.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <ol className="border-t border-hairline self-start">
            {about.focus.map((item, index) => (
              <li key={item.title} className="grid grid-cols-[2.5rem_1fr] border-b border-hairline py-5">
                <span className="text-sm tabular-nums text-subtle pt-1.5">0{index + 1}</span>
                <div>
                  <h2 className="font-display text-2xl lg:text-3xl tracking-tight">{item.title}</h2>
                  <p className="mt-1.5 text-sm text-muted leading-relaxed">{item.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-6 py-20 bg-surface">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-xs font-medium uppercase tracking-[0.22em] text-accent">Experience</h2>
          <div className="mt-8 border-t border-hairline">
            {experience.map((job) => (
              <article key={job.id} className="grid md:grid-cols-[12rem_1fr] gap-3 md:gap-10 border-b border-hairline py-7">
                <div>
                  <p className="text-sm text-muted">{job.period}</p>
                  <p className="text-sm text-subtle mt-1">{job.location}</p>
                </div>
                <div>
                  <h3 className="font-display text-2xl tracking-tight">{job.role}</h3>
                  <p className="text-accent text-sm mt-1.5">{job.company}</p>
                  <ul className="mt-4 space-y-2 text-sm text-muted">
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

          <h2 className="text-xs font-medium uppercase tracking-[0.22em] text-accent mt-20">Education</h2>
          <dl className="mt-8 border-t border-hairline">
            {about.education.map((edu) => (
              <div key={edu.degree} className="grid md:grid-cols-[12rem_1fr] gap-2 md:gap-10 border-b border-hairline py-6">
                <dt className="text-sm text-muted pt-1">{edu.year}</dt>
                <dd>
                  <p className="font-display text-2xl tracking-tight">{edu.degree}</p>
                  <p className="text-sm text-muted mt-1.5">{edu.school}</p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-xs font-medium uppercase tracking-[0.22em] text-accent">Skills</h2>
          <dl className="mt-8 border-t border-hairline">
            {skillGroups.map((group) => (
              <div key={group.label} className="grid md:grid-cols-[12rem_1fr] gap-1 md:gap-10 border-b border-hairline py-5">
                <dt className="text-xs font-medium uppercase tracking-wider text-subtle pt-1">{group.label}</dt>
                <dd className="text-sm leading-relaxed text-muted">{group.items.join(", ")}</dd>
              </div>
            ))}
            <div className="grid md:grid-cols-[12rem_1fr] gap-1 md:gap-10 border-b border-hairline py-5">
              <dt className="text-xs font-medium uppercase tracking-wider text-subtle pt-1">Languages</dt>
              <dd className="text-sm leading-relaxed text-muted">
                {languages.map((lang) => `${lang.name} (${lang.level})`).join(", ")}
              </dd>
            </div>
          </dl>
        </div>
      </section>
    </>
  );
}
