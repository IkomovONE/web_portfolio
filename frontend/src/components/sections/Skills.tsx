"use client";

import { useInView } from "react-intersection-observer";
import { skills } from "@/data/portfolio";
import { Card, CardContent } from "@/components/ui/Card";

const skillCategories = [
  { key: "frontend", label: "Frontend", icon: "M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4", color: "indigo" },
  { key: "backend", label: "Backend", icon: "M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4", color: "emerald" },
  { key: "devops", label: "DevOps & Cloud", icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z", color: "amber" },
  { key: "tools", label: "Tools & Others", icon: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z", color: "rose" },
] as const;

export function Skills() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="skills" ref={ref} className="py-20 lg:py-32 px-6 bg-zinc-50 dark:bg-zinc-950">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 text-sm font-medium mb-4">
            Skills
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-zinc-900 dark:text-white mb-4">
            Technologies & Tools
          </h2>
          <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            My technical toolkit—constantly evolving as I learn and grow
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, catIndex) => (
            <Card
              key={category.key}
              variant="bordered"
              padding="lg"
              className={`${inView ? "animate-fade-in-up opacity-100" : "opacity-0"}`}
              style={{ animationDelay: `${catIndex * 100}ms` }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-12 h-12 rounded-xl bg-${category.color}-100 dark:bg-${category.color}-900/30 flex items-center justify-center`}>
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={category.icon} />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-zinc-900 dark:text-white">{category.label}</h3>
              </div>

              <div className="space-y-4">
                {skills[category.key as keyof typeof skills].map((skill, skillIndex) => (
                  <div key={skill.name} className={`${inView ? "animate-fade-in-up opacity-100" : "opacity-0"}`} style={{ animationDelay: `${catIndex * 100 + skillIndex * 50}ms` }}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="font-medium text-zinc-700 dark:text-zinc-300">{skill.name}</span>
                      <span className="text-zinc-500 dark:text-zinc-400">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full bg-${category.color}-500 transition-all duration-1000 ease-out`}
                        style={{ width: inView ? `${skill.level}%` : "0%" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-16" style={{ animationDelay: "400ms" }}>
          <Card variant="bordered" padding="lg" className={`${inView ? "animate-fade-in-up opacity-100" : "opacity-0"}`}>
            <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-6 text-center">Currently Exploring</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {["Kubernetes", "GraphQL", "Rust", "AI/ML Integration", "System Design"].map((tech) => (
                <span key={tech} className="px-4 py-2 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-medium border border-zinc-200 dark:border-zinc-700">
                  {tech}
                </span>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}