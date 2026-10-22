"use client";

import { useInView } from "react-intersection-observer";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { recommendations } from "@/data/portfolio";

export function Recommendations() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="recommendations" ref={ref} className="py-20 lg:py-28 px-6 bg-surface border-t border-hairline">
      <div className="max-w-3xl mx-auto">
        <SectionHeader
          label="References"
          title="Written by people who worked with me"
          description="Two references from the Triplan capstone and from university courses."
        />

        <div className="border-t border-hairline">
          {recommendations.map((rec, index) => (
            <figure
              key={rec.name}
              className={`border-b border-hairline py-10 ${
                inView ? "animate-rise" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <blockquote className="font-display text-xl lg:text-2xl leading-relaxed tracking-tight text-pretty">
                &ldquo;{rec.text}&rdquo;
              </blockquote>
              <figcaption className="mt-6">
                <p className="text-sm font-medium">{rec.name}</p>
                <p className="text-sm text-muted mt-1">{rec.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
