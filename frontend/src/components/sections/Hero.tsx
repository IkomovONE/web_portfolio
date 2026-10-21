"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { personalInfo } from "@/data/portfolio";

const roles = ["Junior Software Engineer", "Backend Developer", "Cloud Engineer", "Problem Solver"];

export function Hero() {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setMounted(true);
      setVisible(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);
  const [currentRole, setCurrentRole] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!mounted) return;

    const role = roles[currentRole];
    const speed = isDeleting ? 50 : 100;

    const timeout = setTimeout(() => {
      if (isDeleting) {
        setText(role.slice(0, text.length - 1));
        if (text.length === 0) {
          setIsDeleting(false);
          setCurrentRole((prev) => (prev + 1) % roles.length);
        }
      } else {
        setText(role.slice(0, text.length + 1));
        if (text.length === role.length) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [text, isDeleting, currentRole, mounted]);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-16 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-transparent to-emerald-500/10 dark:from-indigo-500/5 dark:to-emerald-500/5" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-500/5 via-transparent to-transparent" />

      <div className="relative max-w-6xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className={visible ? "animate-fade-in-up opacity-100" : "opacity-0"}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-100/50 dark:bg-indigo-900/20 border border-indigo-200/50 dark:border-indigo-800/50 mb-6 text-sm font-medium text-indigo-700 dark:text-indigo-300">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500" />
              </span>
              Available for freelance & full-time opportunities
            </div>

            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-zinc-900 dark:text-white mb-6 leading-[1.1]">
              Hi, I&apos;m <span className="text-indigo-600 dark:text-indigo-400">{personalInfo.name}</span>
            </h1>

            <div className="mb-8 min-h-[60px]">
              <p className="text-2xl lg:text-3xl font-medium text-zinc-600 dark:text-zinc-300 min-h-[2.5em]">
                {text || <span className="text-zinc-400 dark:text-zinc-500">{roles[0]}</span>}
                <span className="animate-blink text-indigo-600 dark:text-indigo-400">|</span>
              </p>
            </div>

            <p className="text-lg lg:text-xl text-zinc-600 dark:text-zinc-400 max-w-xl mb-10 leading-relaxed">
              {personalInfo.tagline}
            </p>

            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="group">
                View Projects
                <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Button>
              <Button variant="outline" size="lg">
                Get In Touch
              </Button>
            </div>

            <div className="mt-12 flex flex-wrap gap-8 text-zinc-600 dark:text-zinc-400">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <span>{personalInfo.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href={`mailto:${personalInfo.email}`} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  {personalInfo.email}
                </a>
              </div>
            </div>
          </div>

          <div className="relative" style={{ animationDelay: "200ms" }}>
            <div className={visible ? "animate-fade-in-right opacity-100" : "opacity-0"}>
              <div className="relative aspect-square max-w-lg mx-auto">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-emerald-500/20 rounded-3xl blur-2xl animate-pulse-slow" />
                <div className="relative bg-white dark:bg-zinc-900 rounded-3xl shadow-2xl border border-zinc-200 dark:border-zinc-800 p-2">
                  <div className="bg-zinc-100 dark:bg-zinc-800 rounded-2xl p-8 font-mono text-sm text-zinc-700 dark:text-zinc-300 overflow-hidden">
                    <div className="flex gap-2 mb-4">
                      <div className="w-3 h-3 rounded-full bg-rose-500" />
                      <div className="w-3 h-3 rounded-full bg-amber-500" />
                      <div className="w-3 h-3 rounded-full bg-emerald-500" />
                    </div>
                    <pre className="whitespace-pre-wrap"><code>{`const developer = {
  name: "Daniil Komov",
  role: "Junior Software Engineer",
  stack: ["Go", "TypeScript", "Python", "AWS"],
  education: "MSc Software & Systems Engineering",
  openToWork: true
};

console.log("Let's build something great!");`}</code></pre>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl" />
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl" />
            </div>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-3 gap-8 text-center" style={{ animationDelay: "400ms" }}>
          <div className={visible ? "animate-fade-in-up opacity-100" : "opacity-0"}>
            <div className="text-4xl lg:text-5xl font-bold text-zinc-900 dark:text-white">2026</div>
            <div className="text-zinc-600 dark:text-zinc-400 mt-1">Graduated MSc</div>
          </div>
          <div className={visible ? "animate-fade-in-up opacity-100" : "opacity-0"} style={{ animationDelay: "100ms" }}>
            <div className="text-4xl lg:text-5xl font-bold text-zinc-900 dark:text-white">2</div>
            <div className="text-zinc-600 dark:text-zinc-400 mt-1">Major Projects</div>
          </div>
          <div className={visible ? "animate-fade-in-up opacity-100" : "opacity-0"} style={{ animationDelay: "200ms" }}>
            <div className="text-4xl lg:text-5xl font-bold text-zinc-900 dark:text-white">4</div>
            <div className="text-zinc-600 dark:text-zinc-400 mt-1">Languages</div>
          </div>
        </div>
      </div>
    </section>
  );
}