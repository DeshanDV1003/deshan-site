import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  const deny = await requireAdmin(); if (deny) return deny;
  const { rows } = await (await db()).query("select * from messages order by created_at desc limit 500");
  return Response.json(rows);
}

export async function PATCH(req: Request) {
  const deny = await requireAdmin(); if (deny) return deny;
  const { id, read } = await req.json();
  await (await db()).query("update messages set read=$2 where id=$1", [id, !!read]);
  return Response.json({ ok: true });
}

export async function DELETE(req: Request) {
  const deny = await requireAdmin(); if (deny) return deny;
  const id = Number(new URL(req.url).searchParams.get("id"));
  await (await db()).query("delete from messages where id=$1", [id]);
  return Response.json({ ok: true });
}
