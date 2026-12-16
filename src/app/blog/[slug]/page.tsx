import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPost } from "@/lib/data";
import { renderMarkdown } from "@/lib/markdown";

export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).slug);
  return post ? { title: post.title, description: post.excerpt, openGraph: { title: post.title, description: post.excerpt, type: "article" } } : {};
}

export default async function PostPage({ params }: Props) {
  const post = await getPost((await params).slug);
  if (!post) notFound();
  return (
    <main className="page">
      <article className="article">
        <Link href="/blog" className="back">← All posts</Link>
        <p className="date" style={{ marginTop: "1.5rem" }}>{new Date(post.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</p>
        <h1>{post.title}</h1>
        <div className="prose" dangerouslySetInnerHTML={{ __html: renderMarkdown(post.content) }} />
      </article>
    </main>
  );
}
