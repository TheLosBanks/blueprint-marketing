"use client";

import { useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "err">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("bad");
      setStatus("ok");
      form.reset();
    } catch {
      setStatus("err");
    }
  }

  const field =
    "w-full rounded-2xl border border-line bg-white/[0.04] px-4 py-3 text-ink placeholder:text-muted/70 outline-none focus:border-accent/60";

  if (status === "ok") {
    return (
      <div className="rounded-2xl border border-line bg-white/[0.04] p-6 text-center">
        <p className="font-display text-lg font-bold text-white">Thanks, that's in.</p>
        <p className="mt-1 text-muted">Kristin will get back to you shortly.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-3">
      <input type="text" name="company_hp" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div className="grid gap-3 sm:grid-cols-2">
        <input name="name" required placeholder="Your name" className={field} />
        <input name="email" type="email" required placeholder="Email" className={field} />
      </div>
      <input name="business" placeholder="Business name (optional)" className={field} />
      <textarea
        name="message"
        required
        rows={4}
        placeholder="What are you trying to grow?"
        className={field}
      />
      <button
        type="submit"
        disabled={status === "sending"}
        className="rounded-full bg-gradient-to-br from-accent to-[#9f86ff] px-6 py-3.5 font-bold text-white shadow-[0_16px_40px_rgba(124,92,255,0.35)] transition-transform hover:-translate-y-0.5 disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Book a Strategy Call"}
      </button>
      {status === "err" && (
        <p className="text-sm text-[#ff9b9b]">
          Something went wrong. Email {""}
          <a className="underline" href="mailto:hello@kristinbuildsbrands.com">
            hello@kristinbuildsbrands.com
          </a>{" "}
          directly.
        </p>
      )}
    </form>
  );
}
