"use client";

import { useInView } from "react-intersection-observer";
import { Card, CardContent } from "@/components/ui/Card";
import { about, personalInfo, languages } from "@/data/portfolio";

export function About() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="about" ref={ref} className="py-20 lg:py-32 px-6 bg-zinc-50 dark:bg-zinc-950">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 text-sm font-medium mb-4">
            About Me
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-zinc-900 dark:text-white mb-4">
            Get to know me better
          </h2>
          <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            Passionate developer crafting digital experiences that make a difference
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className={inView ? "animate-fade-in-up opacity-100" : "opacity-0"}>
            <div className="space-y-6">
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-lg">
                {about.description.split("\n\n")[0]}
              </p>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {about.description.split("\n\n")[1]}
              </p>

              <div className="space-y-4 pt-4 border-t border-zinc-200 dark:border-zinc-800">
                {about.highlights.map((highlight, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center">
                      <svg className="w-5 h-5 text-indigo-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <p className="text-zinc-700 dark:text-zinc-300 pt-1">{highlight}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className={inView ? "animate-fade-in-right opacity-100" : "opacity-0"} style={{ animationDelay: "200ms" }}>
            <Card variant="bordered" padding="lg">
              <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-6">What I Do</h3>
              <div className="space-y-6">
                <div className="p-4 bg-zinc-50 dark:bg-zinc-800/50 rounded-xl">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 rounded-xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center">
                      <svg className="w-6 h-6 text-indigo-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                      </svg>
                    </div>
                    <h4 className="text-xl font-semibold text-zinc-900 dark:text-white">Frontend Development</h4>
                  </div>
                  <p className="text-zinc-600 dark:text-zinc-400">Building responsive, accessible UIs with React, Next.js, and modern CSS</p>
                </div>

                <div className="p-4 bg-zinc-50 dark:bg-zinc-800/50 rounded-xl">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                      <svg className="w-6 h-6 text-emerald-600 dark:text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
                      </svg>
                    </div>
                    <h4 className="text-xl font-semibold text-zinc-900 dark:text-white">Backend Engineering</h4>
                  </div>
                  <p className="text-zinc-600 dark:text-zinc-400">Designing scalable APIs, databases, and microservices with Node.js, Go, and cloud platforms</p>
                </div>

                <div className="p-4 bg-zinc-50 dark:bg-zinc-800/50 rounded-xl">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 rounded-xl bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
                      <svg className="w-6 h-6 text-amber-600 dark:text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                      </svg>
                    </div>
                    <h4 className="text-xl font-semibold text-zinc-900 dark:text-white">DevOps & Cloud</h4>
                  </div>
                  <p className="text-zinc-600 dark:text-zinc-400">Automating deployments, managing infrastructure, and optimizing cloud costs</p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {about.education.map((edu, index) => (
            <Card key={index} variant="bordered" padding="lg" className={inView ? "animate-fade-in-up opacity-100" : "opacity-0"} style={{ animationDelay: `${index * 100}ms` }}>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center">
                  <svg className="w-7 h-7 text-indigo-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-zinc-900 dark:text-white">{edu.degree}</h4>
                  <p className="text-zinc-600 dark:text-zinc-400">{edu.school}</p>
                  <p className="text-sm text-zinc-500 dark:text-zinc-500">{edu.year}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-16" style={{ animationDelay: "400ms" }}>
          <Card variant="bordered" padding="lg" className={`${inView ? "animate-fade-in-up opacity-100" : "opacity-0"}`}>
            <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-6 text-center">Languages</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {languages.map((lang, index) => (
                <div key={index} className="text-center p-4 bg-zinc-50 dark:bg-zinc-800/50 rounded-xl">
                  <p className="font-semibold text-zinc-900 dark:text-white">{lang.name}</p>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">{lang.level}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}