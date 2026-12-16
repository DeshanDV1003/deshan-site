import { db } from "@/lib/db";

export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  const name = String(b?.name ?? "").trim().slice(0, 120);
  const email = String(b?.email ?? "").trim().slice(0, 200);
  const phone = String(b?.phone ?? "").trim().slice(0, 40);
  const subject = String(b?.subject ?? "").trim().slice(0, 200);
  const message = String(b?.message ?? "").trim().slice(0, 5000);
  if (b?.company) return Response.json({ ok: true }); // honeypot: bots fill hidden field
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message)
    return Response.json({ error: "Please fill in your name, a valid email and a message." }, { status: 400 });
  const pg = await db();
  await pg.query("insert into messages(name,email,phone,subject,message) values($1,$2,$3,$4,$5)", [name, email, phone, subject, message]);
  return Response.json({ ok: true });
}
