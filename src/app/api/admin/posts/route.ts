import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

const slugify = (s: string) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 80) || "post";

export async function GET() {
  const deny = await requireAdmin(); if (deny) return deny;
  const { rows } = await (await db()).query("select * from posts order by created_at desc");
  return Response.json(rows);
}

export async function POST(req: Request) {
  const deny = await requireAdmin(); if (deny) return deny;
  const b = await req.json();
  const pg = await db();
  const slug = slugify(b.slug || b.title);
  if (b.id) {
    await pg.query("update posts set slug=$2,title=$3,excerpt=$4,content=$5,published=$6,updated_at=now() where id=$1",
      [b.id, slug, b.title, b.excerpt ?? "", b.content ?? "", b.published !== false]);
  } else {
    await pg.query("insert into posts(slug,title,excerpt,content,published) values($1,$2,$3,$4,$5)",
      [slug, b.title, b.excerpt ?? "", b.content ?? "", b.published !== false]);
  }
  revalidatePath("/blog"); revalidatePath(`/blog/${slug}`); revalidatePath("/");
  return Response.json({ ok: true, slug });
}

export async function DELETE(req: Request) {
  const deny = await requireAdmin(); if (deny) return deny;
  const id = Number(new URL(req.url).searchParams.get("id"));
  await (await db()).query("delete from posts where id=$1", [id]);
  revalidatePath("/blog"); revalidatePath("/");
  return Response.json({ ok: true });
}
