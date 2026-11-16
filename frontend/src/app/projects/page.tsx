import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { projects } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Projects",
  description: "Full-stack and IoT projects by Daniil Komov, with the source on GitHub.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader label="Projects" title="Shipped" lede="Two projects, both deployed or running, both with the source public." />

      <section className="px-6 pb-24 lg:pb-32">
        <ol className="max-w-6xl mx-auto border-t border-hairline">
          {projects.map((project, index) => (
            <li
              key={project.id}
              className="group grid lg:grid-cols-[5rem_1fr_20rem] gap-6 lg:gap-12 border-b border-hairline py-12 lg:py-20"
            >
              <span className="text-sm tabular-nums text-subtle pt-3">0{index + 1}</span>

              <div>
                <h2 className="font-display text-[clamp(3rem,7vw,6.5rem)] leading-[0.95] tracking-[-0.035em] transition-colors duration-300 group-hover:text-accent">
                  {project.title}
                </h2>
                <p className="mt-8 max-w-2xl text-xl text-muted leading-relaxed text-pretty">{project.description}</p>
              </div>

              <div className="flex flex-col gap-6 lg:pt-8">
                <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted">
                  {project.tags.map((tag) => (
                    <li key={tag} className="border-b border-hairline pb-1">
                      {tag}
                    </li>
                  ))}
                </ul>
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-fit text-sm font-medium text-accent underline underline-offset-4 decoration-accent/40 hover:decoration-accent transition-colors"
                  >
                    Source on GitHub
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
