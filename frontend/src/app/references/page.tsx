import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { recommendations } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "References",
  description: "What colleagues and course mates say about working with Daniil Komov.",
};

export default function ReferencesPage() {
  return (
    <>
      <PageHeader
        label="References"
        title="In their words"
        lede="From the Triplan capstone project and from university courses."
      />

      <section className="px-6 pb-24 lg:pb-32">
        <div className="max-w-6xl mx-auto space-y-24 lg:space-y-32">
          {recommendations.map((rec) => (
            <figure key={rec.name} className="grid lg:grid-cols-[1fr_16rem] gap-10 lg:gap-16">
              <blockquote className="font-display italic text-[clamp(1.75rem,3.4vw,3rem)] leading-[1.2] tracking-tight text-pretty">
                &ldquo;{rec.text}&rdquo;
              </blockquote>
              <figcaption className="border-t lg:border-t-0 lg:border-l border-hairline pt-6 lg:pt-2 lg:pl-8">
                <p className="font-medium">{rec.name}</p>
                <p className="text-sm text-muted mt-2 leading-relaxed">{rec.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
