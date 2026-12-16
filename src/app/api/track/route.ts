import { db } from "@/lib/db";

export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  const path = String(b?.path ?? "/").slice(0, 200);
  if (!path.startsWith("/") || path.startsWith("/admin") || path.startsWith("/api")) return new Response(null, { status: 204 });
  const pg = await db();
  await pg.query(
    "insert into page_views(path, day, count) values($1, current_date, 1) on conflict (path, day) do update set count = page_views.count + 1",
    [path]
  );
  return new Response(null, { status: 204 });
}
