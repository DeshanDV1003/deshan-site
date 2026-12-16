import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  const deny = await requireAdmin(); if (deny) return deny;
  const { rows } = await (await db()).query("select * from items order by section, sort, id");
  return Response.json(rows);
}

export async function POST(req: Request) {
  const deny = await requireAdmin(); if (deny) return deny;
  const b = await req.json();
  if (!["experience", "project", "achievement"].includes(b.section)) return Response.json({ error: "Bad section" }, { status: 400 });
  const tags = Array.isArray(b.tags) ? b.tags : String(b.tags ?? "").split(",").map((t: string) => t.trim()).filter(Boolean);
  const vals = [b.section, b.title, b.subtitle ?? "", b.period ?? "", b.body ?? "", tags, b.link ?? "", b.icon ?? "", Number(b.sort) || 0];
  const pg = await db();
  if (b.id) await pg.query("update items set section=$1,title=$2,subtitle=$3,period=$4,body=$5,tags=$6,link=$7,icon=$8,sort=$9 where id=$10", [...vals, b.id]);
  else await pg.query("insert into items(section,title,subtitle,period,body,tags,link,icon,sort) values($1,$2,$3,$4,$5,$6,$7,$8,$9)", vals);
  revalidatePath("/");
  return Response.json({ ok: true });
}

export async function DELETE(req: Request) {
  const deny = await requireAdmin(); if (deny) return deny;
  const id = Number(new URL(req.url).searchParams.get("id"));
  await (await db()).query("delete from items where id=$1", [id]);
  revalidatePath("/");
  return Response.json({ ok: true });
}
