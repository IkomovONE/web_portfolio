"use client";

import { useInView } from "react-intersection-observer";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { exploring, skills } from "@/data/portfolio";

const categories = [
  { key: "frontend", label: "Frontend" },
  { key: "backend", label: "Backend" },
  { key: "devops", label: "Cloud and DevOps" },
  { key: "tools", label: "Tools" },
] as const;

export function Skills() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="skills" ref={ref} className="py-20 lg:py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          label="Skills"
          title="Tools I reach for, by problem area"
          description="No self-assigned percentages. What I would reach for, and when."
        />

        <dl className="border-t border-hairline">
          {categories.map((category) => (
            <div
              key={category.key}
              className={`grid md:grid-cols-[10rem_1fr] gap-2 md:gap-10 border-b border-hairline py-6 ${
                inView ? "animate-rise" : "opacity-0"
              }`}
            >
              <dt className="text-sm font-medium uppercase tracking-wider text-subtle pt-0.5">
                {category.label}
              </dt>
              <dd className="text-muted leading-relaxed">{skills[category.key].join(", ")}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-10 flex flex-wrap items-baseline gap-x-3 gap-y-2">
          <p className="text-sm font-medium uppercase tracking-wider text-subtle">Currently learning</p>
          <p className="text-muted">{exploring.join(", ")}</p>
        </div>
      </div>
    </section>
  );
}
