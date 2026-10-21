"use client";

import { useInView } from "react-intersection-observer";
import { Card, CardContent } from "@/components/ui/Card";
import { recommendations } from "@/data/portfolio";

export function Recommendations() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="recommendations" ref={ref} className="py-20 lg:py-32 px-6 bg-zinc-50 dark:bg-zinc-950">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 text-sm font-medium mb-4">
            Recommendations
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-zinc-900 dark:text-white mb-4">
            What Others Say
          </h2>
          <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            Testimonials from colleagues and mentors
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {recommendations.map((rec, index) => (
            <Card
              key={index}
              variant="bordered"
              padding="lg"
              className={`${inView ? "animate-fade-in-up opacity-100" : "opacity-0"}`}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <CardContent>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center">
                    <svg className="w-6 h-6 text-indigo-600 dark:text-indigo-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M14 17a1 1 0 01-1.414-1.414L15.586 13H11a1 1 0 110-2h4.586l-2.293-2.293a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4zm-8 0a1 1 0 01-1.414-1.414L7.586 13H3a1 1 0 110-2h4.586l-2.293-2.293a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-zinc-900 dark:text-white">{rec.name}</p>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">{rec.role}</p>
                  </div>
                </div>
                <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed text-base">
                  &quot;{rec.text}&quot;
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}