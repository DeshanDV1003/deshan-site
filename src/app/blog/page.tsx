import Link from "next/link";
import type { Metadata } from "next";
import { getPosts } from "@/lib/data";

export const revalidate = 60;
export const metadata: Metadata = { title: "Blog", description: "Notes on .NET, enterprise systems, cloud, MLOps and software engineering by Deshan De Silva." };

export default async function Blog() {
  const posts = await getPosts();
  return (
    <main className="page">
      <p className="kicker">Writing</p>
      <h1 className="heading">The <span className="grad">blog</span></h1>
      {posts.length === 0 ? <p className="muted">No posts yet.</p> : (
        <div className="posts">
          {posts.map((p) => (
            <Link key={p.id} href={`/blog/${p.slug}`} className="card post-card">
              <span className="date">{new Date(p.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</span>
              <h3>{p.title}</h3><p>{p.excerpt}</p><span className="more">Read more →</span>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
