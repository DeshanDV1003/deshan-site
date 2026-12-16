import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  const deny = await requireAdmin(); if (deny) return deny;
  const pg = await db();
  const [daily, pages, totals] = await Promise.all([
    pg.query("select to_char(day,'YYYY-MM-DD') as day, sum(count)::int as views from page_views where day > current_date - 30 group by day order by day"),
    pg.query("select path, sum(count)::int as views from page_views group by path order by views desc limit 10"),
    pg.query(`select
      (select coalesce(sum(count),0)::int from page_views) as views,
      (select coalesce(sum(count),0)::int from page_views where day > current_date - 7) as views7,
      (select count(*)::int from messages) as messages,
      (select count(*)::int from messages where not read) as unread,
      (select count(*)::int from posts) as posts`),
  ]);
  return Response.json({ daily: daily.rows, pages: pages.rows, totals: totals.rows[0] });
}
