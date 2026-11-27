import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { readContent } from "@/lib/db";

export const metadata: Metadata = {
  title: "References",
  description: "What colleagues and course mates say about working with Daniil Komov.",
};

export default function ReferencesPage() {
  const { recommendations } = readContent();

  return (
    <>
      <PageHeader
        label="References"
        title="References"
        lede="From the Triplan capstone project and from university courses."
      />

      <section className="px-6 pb-24 lg:pb-32">
        <div className="max-w-6xl mx-auto divide-y divide-hairline border-t border-hairline">
          {recommendations.map((rec) => (
            <figure key={rec.name} className="grid lg:grid-cols-[1fr_14rem] gap-6 lg:gap-14 py-12 lg:py-14">
              <blockquote className="font-display italic text-xl md:text-2xl lg:text-3xl leading-[1.3] tracking-tight text-pretty">
                &ldquo;{rec.text}&rdquo;
              </blockquote>
              <figcaption className="lg:pt-2">
                <p className="text-sm font-medium">{rec.name}</p>
                <p className="text-sm text-muted mt-1.5 leading-relaxed">{rec.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
