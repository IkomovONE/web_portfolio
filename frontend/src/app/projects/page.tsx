import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ProjectGallery } from "@/components/ProjectGallery";
import { readContent } from "@/lib/db";

export const metadata: Metadata = {
  title: "Projects",
  description: "Full-stack, AI, IoT and systems projects by Daniil Komov, with the source on GitHub.",
};

export default function ProjectsPage() {
  const { projects } = readContent();

  return (
    <>
      <PageHeader label="Projects" title="Projects" lede="Built during my studies and in my own time. The source for each is public." />

      <section className="px-6 pb-24 lg:pb-32">
        <ol className="max-w-6xl mx-auto border-t border-hairline">
          {projects.map((project, index) => (
            <li
              key={project.id}
              className="group grid md:grid-cols-[3rem_1fr] lg:grid-cols-[3rem_1fr_15rem] gap-x-6 gap-y-4 lg:gap-x-10 border-b border-hairline py-8 lg:py-10"
            >
              <span className="text-sm tabular-nums text-subtle pt-2">0{index + 1}</span>

              <div>
                <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] tracking-[-0.035em] transition-colors duration-300 group-hover:text-accent">
                  {project.title}
                </h2>
                <p className="mt-4 max-w-2xl text-base text-muted leading-relaxed text-pretty">{project.description}</p>
              </div>

              <div className="md:col-start-2 lg:col-start-auto flex flex-col gap-4 lg:pt-4">
                <ul className="flex flex-wrap gap-x-3 gap-y-1.5 text-xs text-muted">
                  {project.tags.map((tag) => (
                    <li key={tag} className="border-b border-hairline pb-0.5">
                      {tag}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-col gap-3">
                  {project.images.length > 0 && <ProjectGallery title={project.title} images={project.images} />}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-fit items-center justify-center rounded-md border border-hairline px-6 py-3 text-base font-medium hover:bg-tint transition-colors active:scale-[0.98]"
                    >
                      Source on GitHub
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-fit text-sm font-medium text-accent underline underline-offset-4 decoration-accent/40 hover:decoration-accent transition-colors"
                    >
                      Live demo
                    </a>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
