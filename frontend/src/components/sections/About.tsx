"use client";

import { useInView } from "react-intersection-observer";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { about, languages } from "@/data/portfolio";

export function About() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="about" ref={ref} className="py-20 lg:py-28 px-6 bg-surface border-t border-hairline">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          label="About"
          title="What I work on, and how I got there"
          description="A backend engineer who learned to ship by shipping, mostly on AWS."
        />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <div className={inView ? "animate-rise" : "opacity-0"}>
            {about.description.split("\n\n").map((paragraph, index) => (
              <p
                key={index}
                className={`text-muted leading-relaxed text-pretty ${index > 0 ? "mt-5" : ""}`}
              >
                {paragraph}
              </p>
            ))}

            <ul className="mt-10 border-t border-hairline">
              {about.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="border-b border-hairline py-4 text-sm text-foreground leading-relaxed"
                >
                  {highlight}
                </li>
              ))}
            </ul>
          </div>

          <div className={inView ? "animate-rise" : "opacity-0"} style={{ animationDelay: "80ms" }}>
            <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-accent">What I do</h3>
            <dl className="mt-6 border-t border-hairline">
              {about.focus.map((item) => (
                <div key={item.title} className="border-b border-hairline py-5">
                  <dt className="font-medium">{item.title}</dt>
                  <dd className="text-sm text-muted mt-1.5 leading-relaxed">{item.detail}</dd>
                </div>
              ))}
            </dl>

            <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-accent mt-10">Education</h3>
            <dl className="mt-6 border-t border-hairline">
              {about.education.map((edu) => (
                <div key={edu.degree} className="border-b border-hairline py-5">
                  <dt className="font-medium">{edu.degree}</dt>
                  <dd className="text-sm text-muted mt-1.5">
                    {edu.school}, {edu.year}
                  </dd>
                </div>
              ))}
            </dl>

            <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-accent mt-10">Languages</h3>
            <p className="text-muted mt-5 leading-relaxed">
              {languages.map((lang) => `${lang.name} (${lang.level})`).join(", ")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
