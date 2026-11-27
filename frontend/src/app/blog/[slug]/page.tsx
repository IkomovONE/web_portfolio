import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { formatPostDate } from "@/data/posts";
import { readContent } from "@/lib/db";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return readContent().posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const post = readContent().posts.find((item) => item.slug === slug);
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
  const post = readContent().posts.find((item) => item.slug === slug);
  if (!post) notFound();

  return (
    <article className="px-6 pt-32 pb-24 lg:pt-44">
      <div className="max-w-3xl mx-auto">
        <Link href="/blog" className="text-sm text-muted hover:text-accent transition-colors">
          All posts
        </Link>

        <time dateTime={post.date} className="block mt-12 text-sm text-accent">
          {formatPostDate(post.date)}
        </time>

        <h1 className="font-display text-[clamp(2.75rem,6vw,5rem)] leading-[1] tracking-[-0.035em] mt-5 text-balance">
          {post.title}
        </h1>
        <p className="mt-6 text-lg lg:text-xl text-muted leading-snug text-pretty">{post.excerpt}</p>
        {post.source && <p className="mt-4 text-sm text-subtle">{post.source}</p>}

        {post.images?.map((image) => (
          <figure key={image.src} className="mt-12">
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              sizes="(min-width: 768px) 48rem, 100vw"
              className="w-full h-auto rounded-sm"
            />
          </figure>
        ))}

        <div className="mt-12 border-t border-hairline pt-10 space-y-6 text-base lg:text-lg leading-relaxed">
          {post.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </article>
  );
}
