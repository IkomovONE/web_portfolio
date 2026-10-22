"use client";

import { useInView } from "react-intersection-observer";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { projects } from "@/data/portfolio";

export function Projects() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="projects" ref={ref} className="py-20 lg:py-28 px-6 bg-surface border-t border-hairline">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          label="Projects"
          title="Two projects shipped end to end"
          description="Both deployed on real infrastructure, both with the source public."
        />

        <div className="border-t border-hairline">
          {projects.map((project, index) => (
            <article
              key={project.id}
              className={`grid lg:grid-cols-[14rem_1fr] gap-4 lg:gap-12 border-b border-hairline py-10 ${
                inView ? "animate-rise" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <div>
                <h3 className="font-display text-2xl tracking-tight">{project.title}</h3>
                <p className="text-sm text-muted mt-2 leading-relaxed">{project.tags.join(", ")}</p>
              </div>

              <div>
                <p className="text-muted leading-relaxed max-w-2xl text-pretty">{project.description}</p>

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-5 text-sm text-accent hover:underline underline-offset-4 transition-colors"
                  >
                    View the source on GitHub
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.75}
                        d="M7 17L17 7M9 7h8v8"
                      />
                    </svg>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
