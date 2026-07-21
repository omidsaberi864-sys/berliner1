import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { name, email, message } = await req.json();

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  // ── Choose your email provider ─────────────────────────
  // Option A: Resend (recommended — resend.com)
  //   npm install resend
  //   const { Resend } = await import("resend");
  //   const resend = new Resend(process.env.RESEND_API_KEY);
  //   await resend.emails.send({ from: "...", to: "...", subject: `...`, text: message });

  // Option B: Formspree (no backend code needed — just change ContactForm fetch URL)

  // Option C: Nodemailer
  //   npm install nodemailer

  // For now: log and return OK (replace with real sending above)
  console.log("Contact form submission:", { name, email, message });

  return NextResponse.json({ ok: true });
}
