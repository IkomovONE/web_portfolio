"use client";

import { useInView } from "react-intersection-observer";
import { Card, CardContent } from "@/components/ui/Card";
import { experience } from "@/data/portfolio";

export function Experience() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="experience" ref={ref} className="py-20 lg:py-32 px-6 bg-white dark:bg-zinc-950">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 text-sm font-medium mb-4">
            Experience
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-zinc-900 dark:text-white mb-4">
            My Journey
          </h2>
          <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            Professional experience building products at scale
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-indigo-500 to-emerald-500" />

          {experience.map((job, index) => (
            <div
              key={job.id}
              className={`relative pl-20 pb-12 ${inView ? "animate-fade-in-up opacity-100" : "opacity-0"}`}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="absolute left-0 top-1 w-4 h-4 rounded-full bg-indigo-500 border-4 border-white dark:border-zinc-950 z-10" />
              <div className="absolute left-2 top-5 h-full w-0.5 bg-zinc-200 dark:bg-zinc-800" style={{ display: index === experience.length - 1 ? "none" : "block" }} />

              <Card variant="bordered" padding="lg" className="hover:shadow-xl transition-shadow duration-300">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-zinc-900 dark:text-white">{job.role}</h3>
                    <p className="text-indigo-600 dark:text-indigo-400 font-medium mt-1">{job.company}</p>
                  </div>
                  <div className="flex flex-col items-end text-right">
                    <span className="px-3 py-1 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 text-sm font-medium">
                      {job.period}
                    </span>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">{job.location}</p>
                  </div>
                </div>

                <ul className="space-y-3">
                  {job.description.map((desc, descIndex) => (
                    <li key={descIndex} className="flex items-start gap-3 text-zinc-600 dark:text-zinc-400">
                      <svg className="flex-shrink-0 w-5 h-5 text-indigo-500 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{desc}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}