"use client";

import { useState } from "react";
import { brand } from "@/lib/brand";
import Mark from "./Mark";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line backdrop-blur-xl bg-[rgba(8,12,24,0.72)]">
      <div className="mx-auto flex w-[min(1180px,calc(100%-32px))] items-center justify-between py-4">
        <a href="#home" className="flex items-center gap-3 font-display font-bold tracking-tight">
          <Mark />
          <span className="text-[1.05rem]">{brand.wordmark}</span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Main">
          {brand.nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-[0.95rem] font-semibold text-muted transition-colors hover:text-white"
            >
              {n.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-full bg-gradient-to-br from-accent to-[#9f86ff] px-5 py-2.5 text-[0.92rem] font-bold text-white shadow-[0_14px_34px_rgba(124,92,255,0.35)] transition-transform hover:-translate-y-0.5"
          >
            Book a Call
          </a>
        </nav>

        <button
          className="md:hidden text-muted"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></>}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="md:hidden border-t border-line bg-[rgba(10,14,28,0.97)]">
          <div className="mx-auto flex w-[min(1180px,calc(100%-32px))] flex-col gap-1 py-3">
            {brand.nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 font-semibold text-muted hover:bg-white/5 hover:text-white"
              >
                {n.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-1 rounded-full bg-gradient-to-br from-accent to-[#9f86ff] px-5 py-3 text-center font-bold text-white"
            >
              Book a Call
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
