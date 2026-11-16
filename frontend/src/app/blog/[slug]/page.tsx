import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getPost, posts } from "@/data/posts";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Not found" };
  return { title: post.title, description: post.excerpt };
}

export default function PostPage({ params }: { params: Params }) {
  return (
    <Suspense>
      <Post params={params} />
    </Suspense>
  );
}

async function Post({ params }: { params: Params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <article className="px-6 pt-32 pb-24 lg:pt-44">
      <div className="max-w-3xl mx-auto">
        <Link href="/blog" className="text-sm text-muted hover:text-accent transition-colors">
          All notes
        </Link>

        {post.draft && (
          <p className="mt-12 text-xs font-medium uppercase tracking-[0.18em] text-accent">Draft</p>
        )}

        <h1 className="font-display text-[clamp(3rem,8vw,6.5rem)] leading-[0.95] tracking-[-0.04em] mt-6 text-balance">
          {post.title}
        </h1>
        <p className="mt-8 text-xl lg:text-2xl text-muted leading-snug text-pretty">{post.excerpt}</p>

        <div className="mt-14 border-t border-hairline pt-12 space-y-7 text-lg leading-relaxed">
          {post.body.map((paragraph) => (
            <p key={paragraph} className={paragraph.startsWith("[") ? "text-subtle italic" : ""}>
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </article>
  );
}
