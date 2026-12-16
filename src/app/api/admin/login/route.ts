import { checkPassword, createSession } from "@/lib/auth";

export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  if (!checkPassword(String(b?.password ?? ""))) {
    await new Promise((r) => setTimeout(r, 800));
    return Response.json({ error: "Wrong password" }, { status: 401 });
  }
  await createSession();
  return Response.json({ ok: true });
}
