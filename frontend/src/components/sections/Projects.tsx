"use client";

import { useState } from "react";
import { useInView } from "react-intersection-observer";
import { Card, CardContent, CardFooter } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Tag";
import { projects } from "@/data/portfolio";

export function Projects() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
  const [filter, setFilter] = useState<"all" | "featured">("all");
  const [expanded, setExpanded] = useState<number | null>(null);

  const filteredProjects = filter === "featured" ? projects.filter(p => p.featured) : projects;

  return (
    <section ref={ref} className="py-20 lg:py-32 px-6 bg-white dark:bg-zinc-950">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 text-sm font-medium mb-4">
              Projects
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-zinc-900 dark:text-white mb-4">
              Selected Work
            </h2>
            <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl">
              A collection of projects I've built, contributed to, or am currently working on
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              variant={filter === "all" ? "primary" : "outline"}
              size="sm"
              onClick={() => setFilter("all")}
            >
              All Projects
            </Button>
            <Button
              variant={filter === "featured" ? "primary" : "outline"}
              size="sm"
              onClick={() => setFilter("featured")}
            >
              Featured
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <Card
              key={project.id}
              variant="bordered"
              padding="none"
              className={`${inView ? "animate-fade-in-up opacity-100" : "opacity-0"} overflow-hidden group ${expanded === project.id ? "lg:col-span-2 lg:row-span-2 z-10" : ""}`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative aspect-video overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-emerald-500/10" />
                <div className="absolute inset-0 flex items-center justify-center text-zinc-400 dark:text-zinc-600 font-mono text-sm">
                  {project.image}
                </div>
                {project.featured && (
                  <div className="absolute top-4 left-4">
                    <Tag variant="primary" size="sm">Featured</Tag>
                  </div>
                )}
              </div>

              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-zinc-600 dark:text-zinc-400 mb-4 line-clamp-3">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <Tag key={tag} variant="default" size="sm">{tag}</Tag>
                  ))}
                </div>

                <div className="flex gap-3">
                  {project.github && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="flex-1 justify-center gap-2"
                      onClick={(e) => {
                        e.stopPropagation();
                        window.open(project.github!, "_blank");
                      }}
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                      </svg>
                      Code
                    </Button>
                  )}
                  {project.demo && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 justify-center gap-2"
                      onClick={(e) => {
                        e.stopPropagation();
                        window.open(project.demo!, "_blank");
                      }}
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                      Demo
                    </Button>
                  )}
                </div>
              </CardContent>

              <CardFooter className="px-6 pb-6">
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full justify-center text-zinc-500 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400"
                  onClick={() => setExpanded(expanded === project.id ? null : project.id)}
                >
                  {expanded === project.id ? "Show Less" : "View Details"}
                  <svg className={`w-4 h-4 transition-transform ${expanded === project.id ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <p className="text-zinc-600 dark:text-zinc-400">No projects found</p>
          </div>
        )}
      </div>
    </section>
  );
}