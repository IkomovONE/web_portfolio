import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { posts } from "@/data/posts";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes on building, deploying, and running software.",
};

export default function BlogPage() {
  return (
    <>
      <PageHeader
        label="Blog"
        title="Notes"
        lede="Short write-ups on building, deploying and running software. Some of them are still drafts."
      />

      <section className="px-6 pb-24 lg:pb-32">
        <ul className="max-w-6xl mx-auto border-t border-hairline">
          {posts.map((post, index) => (
            <li key={post.slug} className="border-b border-hairline">
              <Link
                href={`/blog/${post.slug}`}
                className="group grid md:grid-cols-[5rem_1fr_auto] gap-4 md:gap-10 py-10 lg:py-14 items-baseline"
              >
                <span className="text-sm tabular-nums text-subtle">0{index + 1}</span>
                <div>
                  <h2 className="font-display text-[clamp(2.25rem,5vw,4.5rem)] leading-[1] tracking-[-0.03em] transition-colors duration-300 group-hover:text-accent">
                    {post.title}
                  </h2>
                  <p className="mt-5 max-w-2xl text-muted leading-relaxed text-pretty">{post.excerpt}</p>
                </div>
                {post.draft && (
                  <span className="w-fit text-xs font-medium uppercase tracking-[0.18em] text-accent border border-accent/40 rounded-sm px-2 py-1">
                    Draft
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
