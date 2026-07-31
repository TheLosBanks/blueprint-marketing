import { NextRequest, NextResponse } from "next/server";
import { brand } from "@/lib/brand";

export async function POST(req: NextRequest) {
  let body: Record<string, string> = {};
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  // Honeypot: silently accept bots without doing anything.
  if (body.company_hp) return NextResponse.json({ ok: true });

  const { name, email, message } = body;
  if (!name || !email || !message) {
    return NextResponse.json({ ok: false, error: "missing fields" }, { status: 400 });
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL || brand.email;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (key && from) {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to,
        reply_to: email,
        subject: `New inquiry from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\nBusiness: ${body.business || "n/a"}\n\n${message}`,
      }),
    });
    if (!r.ok) return NextResponse.json({ ok: false }, { status: 502 });
  } else {
    // Preview mode: log so the form still works without email configured.
    console.log("[contact]", { name, email, business: body.business, message });
  }

  return NextResponse.json({ ok: true });
}
