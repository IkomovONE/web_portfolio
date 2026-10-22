"use client";

import { useEffect, useState } from "react";
import { personalInfo } from "@/data/portfolio";

const primaryButton =
  "inline-flex items-center justify-center rounded-md bg-accent-bg text-accent-fg font-medium px-6 py-3 text-base transition-[background-color,transform] duration-150 ease-out hover:bg-accent-bg-hover active:scale-[0.98]";

const secondaryButton =
  "inline-flex items-center justify-center rounded-md border border-hairline text-foreground font-medium px-6 py-3 text-base transition-colors duration-150 hover:bg-accent-tint active:scale-[0.98]";

export function Hero() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 60);
    return () => clearTimeout(timer);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const facts = [
    { value: "2026", label: "Graduated MSc" },
    { value: "2", label: "Shipped projects" },
    { value: "4", label: "Languages" },
  ];

  return (
    <section className="pt-32 pb-16 lg:pt-40 lg:pb-24 px-6">
      <div className="max-w-5xl mx-auto">
        <p className={`text-sm text-accent ${visible ? "animate-fade-in" : "opacity-0"}`}>
          {personalInfo.location}
        </p>

        <h1
          className={`font-display text-5xl sm:text-6xl lg:text-7xl tracking-tight leading-[1.05] mt-6 ${
            visible ? "animate-rise" : "opacity-0"
          }`}
        >
          {personalInfo.name}
        </h1>

        <p
          className={`text-xl lg:text-2xl text-muted mt-5 ${visible ? "animate-rise" : "opacity-0"}`}
          style={{ animationDelay: "60ms" }}
        >
          {personalInfo.title}
        </p>

        <p
          className={`text-lg text-muted mt-6 max-w-2xl text-pretty ${visible ? "animate-rise" : "opacity-0"}`}
          style={{ animationDelay: "120ms" }}
        >
          {personalInfo.tagline}
        </p>

        <div
          className={`flex flex-wrap items-center gap-3 mt-10 ${visible ? "animate-rise" : "opacity-0"}`}
          style={{ animationDelay: "180ms" }}
        >
          <button type="button" onClick={() => scrollTo("projects")} className={primaryButton}>
            View projects
          </button>
          <a href={`mailto:${personalInfo.email}`} className={secondaryButton}>
            {personalInfo.email}
          </a>
        </div>

        <dl
          className={`mt-16 border-t border-hairline grid grid-cols-3 divide-x divide-hairline ${
            visible ? "animate-fade-in" : "opacity-0"
          }`}
          style={{ animationDelay: "240ms" }}
        >
          {facts.map((fact) => (
            <div key={fact.label} className="pt-6 px-5 first:pl-0 last:pr-0">
              <dt className="text-sm text-muted">{fact.label}</dt>
              <dd className="font-display text-3xl lg:text-4xl mt-2">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
