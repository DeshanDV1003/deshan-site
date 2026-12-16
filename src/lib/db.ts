import { Pool } from "pg";
import { seedItems, seedPosts } from "./seed";

declare global {
  // eslint-disable-next-line no-var
  var __pgPool: Pool | undefined;
  // eslint-disable-next-line no-var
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

async function init() {
  const db = pool();
  await db.query(schema);
  const { rows } = await db.query("select count(*)::int as n from items");
  if (rows[0].n === 0) {
    for (const it of seedItems) {
      await db.query(
        "insert into items(section,title,subtitle,period,body,tags,link,icon,sort) values($1,$2,$3,$4,$5,$6,$7,$8,$9)",
        [it.section, it.title, it.subtitle ?? "", it.period ?? "", it.body ?? "", it.tags ?? [], it.link ?? "", it.icon ?? "", it.sort]
      );
    }
  }
  const p = await db.query("select count(*)::int as n from posts");
  if (p.rows[0].n === 0) {
    for (const post of seedPosts) {
      await db.query("insert into posts(slug,title,excerpt,content) values($1,$2,$3,$4)", [post.slug, post.title, post.excerpt, post.content]);
    }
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
