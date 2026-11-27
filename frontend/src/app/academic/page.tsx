import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { academicWorks } from "@/data/academic";

export const metadata: Metadata = {
  title: "Academic work",
  description: "Daniil Komov's bachelor's and master's theses at LUT University.",
};

export default function AcademicPage() {
  return (
    <>
      <PageHeader
        label="Academic work"
        title="Academic work"
        lede="Research completed at LUT University. Read the official publication record or download the full thesis."
      />

      <section className="px-6 pb-24 lg:pb-32">
        <ol className="max-w-6xl mx-auto border-t border-hairline">
          {academicWorks.map((work, index) => (
            <li
              key={work.publication}
              className="group grid md:grid-cols-[3rem_1fr] lg:grid-cols-[3rem_1fr_15rem] gap-x-6 gap-y-4 lg:gap-x-10 border-b border-hairline py-8 lg:py-10"
            >
              <span className="text-sm tabular-nums text-subtle pt-2">0{index + 1}</span>

              <div>
                <p className="text-sm text-accent">{work.degree} · {work.school} · {work.year}</p>
                <h2 className="mt-3 font-display text-[clamp(2.25rem,4vw,3.75rem)] leading-[0.98] tracking-[-0.035em] transition-colors duration-300 group-hover:text-accent text-pretty">
                  {work.title}
                </h2>
                <p className="mt-4 max-w-2xl text-base text-muted leading-relaxed text-pretty">{work.description}</p>
              </div>

              <div className="md:col-start-2 lg:col-start-auto flex flex-col gap-4 lg:pt-4">
                <ul className="flex flex-wrap gap-x-3 gap-y-1.5 text-xs text-muted">
                  {work.tags.map((tag) => (
                    <li key={tag} className="border-b border-hairline pb-0.5">{tag}</li>
                  ))}
                </ul>
                <div className="flex flex-col items-start gap-3">
                  <a
                    href={work.publication}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-fit items-center justify-center rounded-md border border-solid bg-solid px-5 py-2.5 text-sm font-medium text-on-solid transition-opacity hover:opacity-90 active:scale-[0.98]"
                  >
                    Publication page
                  </a>
                  <a
                    href={work.download}
                    download={work.filename}
                    className="inline-flex w-fit items-center justify-center rounded-md border border-hairline px-5 py-2.5 text-sm font-medium hover:bg-tint transition-colors active:scale-[0.98]"
                  >
                    Download for reading
                  </a>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
