import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { formatPostDate } from "@/data/posts";
import { readContent } from "@/lib/db";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes on building, deploying, and running software.",
};

export default function BlogPage() {
  const { posts } = readContent();

  return (
    <>
      <PageHeader label="Blog" title="Blog" lede="Notes on building, deploying and running software." />

      <section className="px-6 pb-24 lg:pb-32">
        <ul className="max-w-6xl mx-auto border-t border-hairline">
          {posts.map((post) => (
            <li key={post.slug} className="border-b border-hairline">
              <Link
                href={`/blog/${post.slug}`}
                className="group grid md:grid-cols-[10rem_1fr] gap-2 md:gap-10 py-7 lg:py-9"
              >
                <time dateTime={post.date} className="text-sm text-muted pt-1.5">
                  {formatPostDate(post.date)}
                </time>
                <div>
                  <h2 className="font-display text-[clamp(1.75rem,3.6vw,3rem)] leading-[1.02] tracking-[-0.03em] transition-colors duration-300 group-hover:text-accent">
                    {post.title}
                  </h2>
                  <p className="mt-3 max-w-2xl text-sm text-muted leading-relaxed text-pretty">{post.excerpt}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
