import { Pool } from "pg";
import { seedItems, seedPosts } from "./seed";

declare global {
  var __pgPool: Pool | undefined;
  var __dbReady: Promise<void> | undefined;
}

function makePool() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set");
  return new Pool({
    connectionString: url,
    ssl: url.includes("localhost") ? false : { rejectUnauthorized: false },
    max: 3,
    idleTimeoutMillis: 10_000,
  });
}

export function pool() {
  if (!global.__pgPool) global.__pgPool = makePool();
  return global.__pgPool;
}

const schema = `
create table if not exists items (
  id serial primary key,
  section text not null,            -- experience | project | achievement
  title text not null,
  subtitle text default '',
  period text default '',
  body text default '',
  tags text[] default '{}',
  link text default '',
  icon text default '',
  sort int default 0
);
create table if not exists posts (
  id serial primary key,
  slug text unique not null,
  title text not null,
  excerpt text default '',
  content text default '',
  published boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
create table if not exists messages (
  id serial primary key,
  name text not null,
  email text not null,
  phone text default '',
  subject text default '',
  message text not null,
  read boolean default false,
  created_at timestamptz default now()
);
create table if not exists page_views (
  path text not null,
  day date not null default current_date,
  count int not null default 0,
  primary key (path, day)
);
`;

/**
 * Syncs src/lib/seed.ts into the database on every deploy, so editing the repo updates the site:
 * - a seed entry seen for the first time is inserted (unless an identical title already exists);
 * - raising an entry's `rev` pushes its new text over the database row;
 * - entries you delete in /admin stay deleted (their key is remembered in seed_applied).
 */
async function init() {
  const db = pool();
  await db.query(schema);
  await db.query("create table if not exists seed_applied (key text primary key, rev int not null default 1)");
  const applied = new Map<string, number>(
    (await db.query("select key, rev from seed_applied")).rows.map((r) => [r.key, r.rev])
  );

  try {
  for (const it of seedItems) {
    const key = `item:${it.section}:${it.title}`;
    const rev = it.rev ?? 1;
    const seen = applied.get(key);
    if (seen !== undefined && seen >= rev) continue;
    const vals = [it.section, it.title, it.subtitle ?? "", it.period ?? "", it.body ?? "", it.tags ?? [], it.link ?? "", it.icon ?? "", it.sort];
    const existing = await db.query("select id from items where section=$1 and title=$2 limit 1", [it.section, it.title]);
    if (existing.rows.length && seen !== undefined) {
      await db.query("update items set subtitle=$1,period=$2,body=$3,tags=$4,link=$5,icon=$6,sort=$7 where id=$8", [...vals.slice(2), existing.rows[0].id]);
    } else if (!existing.rows.length && seen === undefined) {
      await db.query("insert into items(section,title,subtitle,period,body,tags,link,icon,sort) values($1,$2,$3,$4,$5,$6,$7,$8,$9)", vals);
    } else if (existing.rows.length && rev > 1) {
      await db.query("update items set subtitle=$1,period=$2,body=$3,tags=$4,link=$5,icon=$6,sort=$7 where id=$8", [...vals.slice(2), existing.rows[0].id]);
    }
    await db.query("insert into seed_applied(key, rev) values($1,$2) on conflict (key) do update set rev=$2", [key, rev]);
  }

  for (const post of seedPosts) {
    const key = `post:${post.slug}`;
    if (applied.has(key)) continue;
    await db.query("insert into posts(slug,title,excerpt,content) values($1,$2,$3,$4) on conflict (slug) do nothing", [post.slug, post.title, post.excerpt, post.content]);
    await db.query("insert into seed_applied(key) values($1) on conflict do nothing", [key]);
  }
  } catch (e) {
    console.error("seed sync failed", e);
  }
}

/** Ensures tables exist (and are seeded) once per server instance. */
export async function db() {
  if (!global.__dbReady) {
    global.__dbReady = init().catch((e) => {
      global.__dbReady = undefined;
      throw e;
    });
  }
  await global.__dbReady;
  return pool();
}

export type Item = {
  id: number;
  section: "experience" | "project" | "achievement";
  title: string;
  subtitle: string;
  period: string;
  body: string;
  tags: string[];
  link: string;
  icon: string;
  sort: number;
};

export type Post = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  published: boolean;
  created_at: string;
};
