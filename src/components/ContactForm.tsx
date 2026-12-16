"use client";
import { useState } from "react";

const EMAILJS = { service: "service_e91f38p", template: "template_t5wnk4h", key: "Nxds5uvSi-8cjwBiV" };

export default function ContactForm() {
  const [status, setStatus] = useState<{ msg: string; err?: boolean }>({ msg: "" });
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const data = {
      name: String(f.get("name")), email: String(f.get("email")), phone: String(f.get("phone") ?? ""),
      subject: String(f.get("subject")), message: String(f.get("message")), company: String(f.get("company") ?? ""),
    };
    setBusy(true); setStatus({ msg: "Sending…" });
    const [saved, mailed] = await Promise.allSettled([
      fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) })
        .then(async (r) => { if (!r.ok) throw new Error((await r.json()).error ?? "Failed"); }),
      data.company ? Promise.resolve() : fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ service_id: EMAILJS.service, template_id: EMAILJS.template, user_id: EMAILJS.key, template_params: data }),
      }).then((r) => { if (!r.ok) throw new Error("Email failed"); }),
    ]);
    setBusy(false);
    if (saved.status === "rejected" && mailed.status === "rejected") {
      setStatus({ msg: "Something went wrong. Please email me directly at deshanvimukthi482@gmail.com.", err: true });
    } else {
      setStatus({ msg: "Thanks! Your message has been sent — I'll get back to you soon." });
      form.reset();
    }
  }

  return (
    <form className="card form reveal" onSubmit={submit}>
      <div className="row">
        <label>Full name<input name="name" required maxLength={120} /></label>
        <label>Email<input name="email" type="email" required maxLength={200} /></label>
      </div>
      <div className="row">
        <label>Mobile number<input name="phone" type="tel" maxLength={40} /></label>
        <label>Subject<input name="subject" required maxLength={200} /></label>
      </div>
      <label>Message<textarea name="message" rows={5} required maxLength={5000} /></label>
      <input className="hp" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button type="submit" className="btn" disabled={busy}>{busy ? "Sending…" : "Send message ➜"}</button>
      <p className={`status${status.err ? " err" : ""}`} role="status" aria-live="polite">{status.msg}</p>
    </form>
  );
}
