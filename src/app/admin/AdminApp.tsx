"use client";
import { useCallback, useEffect, useState } from "react";

type Msg = { id: number; name: string; email: string; phone: string; subject: string; message: string; read: boolean; created_at: string };
type Post = { id?: number; slug?: string; title: string; excerpt: string; content: string; published: boolean; created_at?: string };
type Item = { id?: number; section: string; title: string; subtitle: string; period: string; body: string; tags: string[] | string; link: string; icon: string; sort: number };
type Stats = { daily: { day: string; views: number }[]; pages: { path: string; views: number }[]; totals: Record<string, number> };

const api = async (url: string, opts: RequestInit = {}) => {
  const r = await fetch(url, { ...opts, headers: { "Content-Type": "application/json", ...(opts.headers ?? {}) } });
  if (r.status === 401) { location.reload(); throw new Error("signed out"); }
  if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error ?? `Error ${r.status}`);
  return r.json();
};
const fmt = (d: string) => new Date(d).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" });

export default function AdminApp({ signedIn }: { signedIn: boolean }) {
  if (!signedIn) return <Login />;
  return <Dashboard />;
}

function Login() {
  const [pw, setPw] = useState(""); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  return (
    <main className="admin">
      <form className="card form login" onSubmit={async (e) => {
        e.preventDefault(); setBusy(true); setErr("");
        const r = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password: pw }) });
        setBusy(false);
        if (r.ok) location.reload(); else setErr("Wrong password.");
      }}>
        <h1 style={{ fontSize: "1.5rem" }}>Admin <span className="grad">sign in</span></h1>
        <label>Password<input type="password" value={pw} onChange={(e) => setPw(e.target.value)} autoFocus required /></label>
        <button className="btn" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
        <p className="status err">{err}</p>
      </form>
    </main>
  );
}

function Dashboard() {
  const [tab, setTab] = useState<"overview" | "messages" | "posts" | "content">("overview");
  return (
    <main className="admin">
      <div className="section-head" style={{ alignItems: "center", marginBottom: "1rem" }}>
        <h1 style={{ fontSize: "1.8rem" }}>Admin <span className="grad">dashboard</span></h1>
        <div className="row-actions">
          <a href="/" className="link-btn" target="_blank">View site ↗</a>
          <button className="link-btn" onClick={async () => { await fetch("/api/admin/logout", { method: "POST" }); location.reload(); }}>Sign out</button>
        </div>
      </div>
      <div className="admin-tabs">
        {(["overview", "messages", "posts", "content"] as const).map((t) => (
          <button key={t} className={tab === t ? "on" : ""} onClick={() => setTab(t)}>{t[0].toUpperCase() + t.slice(1)}</button>
        ))}
      </div>
      {tab === "overview" && <Overview />}
      {tab === "messages" && <Messages />}
      {tab === "posts" && <Posts />}
      {tab === "content" && <Content />}
    </main>
  );
}

function Overview() {
  const [s, setS] = useState<Stats | null>(null);
  useEffect(() => { api("/api/admin/stats").then(setS).catch(() => {}); }, []);
  if (!s) return <p className="muted">Loading…</p>;
  const max = Math.max(1, ...s.daily.map((d) => d.views));
  return (
    <>
      <div className="kpis">
        <div className="card kpi"><strong>{s.totals.views}</strong><span>Total page views</span></div>
        <div className="card kpi"><strong>{s.totals.views7}</strong><span>Views, last 7 days</span></div>
        <div className="card kpi"><strong>{s.totals.messages}</strong><span>Messages ({s.totals.unread} unread)</span></div>
        <div className="card kpi"><strong>{s.totals.posts}</strong><span>Blog posts</span></div>
      </div>
      <div className="card" style={{ marginBottom: "1rem" }}>
        <h3>Page views — last 30 days</h3>
        {s.daily.length === 0 ? <p className="muted">No visits recorded yet.</p> :
          <div className="bars">{s.daily.map((d) => <div key={d.day} style={{ height: `${(d.views / max) * 100}%` }} data-tip={`${d.day}: ${d.views}`} />)}</div>}
      </div>
      <div className="card">
        <h3>Top pages</h3>
        <table className="table"><thead><tr><th>Page</th><th>Views</th></tr></thead>
          <tbody>{s.pages.map((p) => <tr key={p.path}><td>{p.path}</td><td>{p.views}</td></tr>)}</tbody></table>
      </div>
    </>
  );
}

function Messages() {
  const [list, setList] = useState<Msg[] | null>(null);
  const load = useCallback(() => api("/api/admin/messages").then(setList), []);
  useEffect(() => { load(); }, [load]);
  if (!list) return <p className="muted">Loading…</p>;
  if (!list.length) return <p className="muted">No messages yet.</p>;
  return (
    <div className="card" style={{ overflowX: "auto" }}>
      <table className="table">
        <thead><tr><th>Received</th><th>From</th><th>Subject &amp; message</th><th /></tr></thead>
        <tbody>{list.map((m) => (
          <tr key={m.id} className={m.read ? "" : "unread"}>
            <td style={{ whiteSpace: "nowrap" }}>{fmt(m.created_at)}</td>
            <td>{m.name}<br /><a className="muted" href={`mailto:${m.email}?subject=Re: ${encodeURIComponent(m.subject)}`}>{m.email}</a>{m.phone && <><br /><span className="muted">{m.phone}</span></>}</td>
            <td><strong>{m.subject}</strong><br /><span style={{ whiteSpace: "pre-wrap", fontWeight: 400 }}>{m.message}</span></td>
            <td><div className="row-actions">
              <button className="link-btn" onClick={async () => { await api("/api/admin/messages", { method: "PATCH", body: JSON.stringify({ id: m.id, read: !m.read }) }); load(); }}>{m.read ? "Mark unread" : "Mark read"}</button>
              <button className="link-btn danger" onClick={async () => { if (confirm("Delete this message?")) { await api(`/api/admin/messages?id=${m.id}`, { method: "DELETE" }); load(); } }}>Delete</button>
            </div></td>
          </tr>))}</tbody>
      </table>
    </div>
  );
}

const emptyPost: Post = { title: "", excerpt: "", content: "", published: true };

function Posts() {
  const [list, setList] = useState<Post[] | null>(null);
  const [edit, setEdit] = useState<Post | null>(null);
  const [err, setErr] = useState("");
  const load = useCallback(() => api("/api/admin/posts").then(setList), []);
  useEffect(() => { load(); }, [load]);
  if (edit) return (
    <form className="card form editor" onSubmit={async (e) => {
      e.preventDefault(); setErr("");
      try { await api("/api/admin/posts", { method: "POST", body: JSON.stringify(edit) }); setEdit(null); load(); } catch (x) { setErr((x as Error).message); }
    }}>
      <h3>{edit.id ? "Edit post" : "New post"}</h3>
      <label>Title<input value={edit.title} onChange={(e) => setEdit({ ...edit, title: e.target.value })} required /></label>
      <label>URL slug (optional)<input value={edit.slug ?? ""} onChange={(e) => setEdit({ ...edit, slug: e.target.value })} placeholder="generated from the title" /></label>
      <label>Short summary<input value={edit.excerpt} onChange={(e) => setEdit({ ...edit, excerpt: e.target.value })} /></label>
      <label>Content (Markdown: ## heading, **bold**, - list, [link](https://…))
        <textarea rows={16} value={edit.content} onChange={(e) => setEdit({ ...edit, content: e.target.value })} /></label>
      <label className="check"><input type="checkbox" checked={edit.published} onChange={(e) => setEdit({ ...edit, published: e.target.checked })} /> Published</label>
      <div className="row-actions"><button className="btn">Save post</button><button type="button" className="btn btn-ghost" onClick={() => setEdit(null)}>Cancel</button></div>
      <p className="status err">{err}</p>
    </form>
  );
  return (
    <>
      <button className="btn" style={{ marginBottom: "1rem" }} onClick={() => setEdit({ ...emptyPost })}>+ New post</button>
      {!list ? <p className="muted">Loading…</p> : (
        <div className="card" style={{ overflowX: "auto" }}><table className="table">
          <thead><tr><th>Title</th><th>Status</th><th>Created</th><th /></tr></thead>
          <tbody>{list.map((p) => (
            <tr key={p.id}><td>{p.title}<br /><span className="muted">/blog/{p.slug}</span></td><td>{p.published ? "Published" : "Draft"}</td><td>{fmt(p.created_at!)}</td>
              <td><div className="row-actions">
                <button className="link-btn" onClick={() => setEdit(p)}>Edit</button>
                {p.published && <a className="link-btn" href={`/blog/${p.slug}`} target="_blank">View</a>}
                <button className="link-btn danger" onClick={async () => { if (confirm(`Delete "${p.title}"?`)) { await api(`/api/admin/posts?id=${p.id}`, { method: "DELETE" }); load(); } }}>Delete</button>
              </div></td></tr>))}</tbody>
        </table></div>)}
    </>
  );
}

const sections = ["experience", "project", "achievement"];
const emptyItem = (section: string): Item => ({ section, title: "", subtitle: "", period: "", body: "", tags: "", link: "", icon: "", sort: 99 });

function Content() {
  const [list, setList] = useState<Item[] | null>(null);
  const [section, setSection] = useState("experience");
  const [edit, setEdit] = useState<Item | null>(null);
  const [err, setErr] = useState("");
  const load = useCallback(() => api("/api/admin/items").then(setList), []);
  useEffect(() => { load(); }, [load]);
  if (edit) return (
    <form className="card form editor" onSubmit={async (e) => {
      e.preventDefault(); setErr("");
      try { await api("/api/admin/items", { method: "POST", body: JSON.stringify(edit) }); setEdit(null); load(); } catch (x) { setErr((x as Error).message); }
    }}>
      <h3>{edit.id ? "Edit" : "Add"} {edit.section}</h3>
      <div className="row3">
        <label>Section<select value={edit.section} onChange={(e) => setEdit({ ...edit, section: e.target.value })} style={{ padding: ".8rem", borderRadius: 12, background: "rgba(0,0,0,.25)", color: "var(--text)", border: "1px solid var(--border)" }}>
          {sections.map((s) => <option key={s} value={s}>{s}</option>)}</select></label>
        <label>Order (lower = first)<input type="number" value={edit.sort} onChange={(e) => setEdit({ ...edit, sort: Number(e.target.value) })} /></label>
        <label>Icon (emoji)<input value={edit.icon} onChange={(e) => setEdit({ ...edit, icon: e.target.value })} /></label>
      </div>
      <label>Title<input value={edit.title} onChange={(e) => setEdit({ ...edit, title: e.target.value })} required /></label>
      <div className="row">
        <label>Subtitle (company / type)<input value={edit.subtitle} onChange={(e) => setEdit({ ...edit, subtitle: e.target.value })} /></label>
        <label>Period<input value={edit.period} onChange={(e) => setEdit({ ...edit, period: e.target.value })} placeholder="Jan 2026 — Present" /></label>
      </div>
      <label>Description (one bullet per line for experience)<textarea rows={5} value={edit.body} onChange={(e) => setEdit({ ...edit, body: e.target.value })} /></label>
      <div className="row">
        <label>Tags (comma separated)<input value={Array.isArray(edit.tags) ? edit.tags.join(", ") : edit.tags} onChange={(e) => setEdit({ ...edit, tags: e.target.value })} /></label>
        <label>Link (GitHub / demo)<input value={edit.link} onChange={(e) => setEdit({ ...edit, link: e.target.value })} /></label>
      </div>
      <div className="row-actions"><button className="btn">Save</button><button type="button" className="btn btn-ghost" onClick={() => setEdit(null)}>Cancel</button></div>
      <p className="status err">{err}</p>
    </form>
  );
  const shown = (list ?? []).filter((i) => i.section === section);
  return (
    <>
      <div className="admin-tabs">
        {sections.map((s) => <button key={s} className={section === s ? "on" : ""} onClick={() => setSection(s)}>{s[0].toUpperCase() + s.slice(1)}s</button>)}
        <button onClick={() => setEdit(emptyItem(section))}>+ Add {section}</button>
      </div>
      {!list ? <p className="muted">Loading…</p> : (
        <div className="card" style={{ overflowX: "auto" }}><table className="table">
          <thead><tr><th>#</th><th>Title</th><th>Details</th><th /></tr></thead>
          <tbody>{shown.map((i) => (
            <tr key={i.id}><td>{i.sort}</td><td>{i.icon} {i.title}</td><td className="muted">{[i.subtitle, i.period].filter(Boolean).join(" · ")}</td>
              <td><div className="row-actions">
                <button className="link-btn" onClick={() => setEdit(i)}>Edit</button>
                <button className="link-btn danger" onClick={async () => { if (confirm(`Delete "${i.title}"?`)) { await api(`/api/admin/items?id=${i.id}`, { method: "DELETE" }); load(); } }}>Delete</button>
              </div></td></tr>))}</tbody>
        </table></div>)}
    </>
  );
}
