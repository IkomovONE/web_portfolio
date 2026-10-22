"use client";

import { useInView } from "react-intersection-observer";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { experience } from "@/data/portfolio";

export function Experience() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="experience" ref={ref} className="py-20 lg:py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          label="Experience"
          title="Two years of building things that had to work"
          description="A capstone project with an industry partner, and the degree that came with it."
        />

        <div className="border-t border-hairline">
          {experience.map((job, index) => (
            <div
              key={job.id}
              className={`grid md:grid-cols-[10rem_1fr] gap-4 md:gap-10 border-b border-hairline py-8 ${
                inView ? "animate-rise" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <div>
                <p className="text-sm text-muted">{job.period}</p>
                <p className="text-sm text-subtle mt-1">{job.location}</p>
              </div>

              <div>
                <h3 className="font-display text-xl lg:text-2xl tracking-tight">{job.role}</h3>
                <p className="text-accent text-sm mt-1.5">{job.company}</p>

                <ul className="mt-5 space-y-3">
                  {job.description.map((desc) => (
                    <li
                      key={desc}
                      className="text-muted leading-relaxed pl-4 border-l-2 border-hairline"
                    >
                      {desc}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
