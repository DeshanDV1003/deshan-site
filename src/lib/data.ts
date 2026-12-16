import { db, type Item, type Post } from "./db";
import { seedItems, seedPosts } from "./seed";

/** Reads content from Postgres; falls back to the built-in seed if the DB is unreachable. */
export async function getItems(): Promise<Item[]> {
  try {
    const { rows } = await (await db()).query("select * from items order by sort, id");
    return rows;
  } catch (e) {
    console.error("getItems fallback:", e);
    return seedItems.map((s, i) => ({ id: i + 1, subtitle: "", period: "", body: "", tags: [], link: "", icon: "", ...s })) as Item[];
  }
}

export async function getPosts(): Promise<Post[]> {
  try {
    const { rows } = await (await db()).query("select * from posts where published order by created_at desc");
    return rows;
  } catch (e) {
    console.error("getPosts fallback:", e);
    return seedPosts.map((p, i) => ({ id: i + 1, published: true, created_at: new Date().toISOString(), ...p }));
  }
}

export async function getPost(slug: string): Promise<Post | null> {
  try {
    const { rows } = await (await db()).query("select * from posts where slug=$1 and published", [slug]);
    return rows[0] ?? null;
  } catch {
    const p = seedPosts.find((x) => x.slug === slug);
    return p ? { id: 1, published: true, created_at: new Date().toISOString(), ...p } : null;
  }
}
