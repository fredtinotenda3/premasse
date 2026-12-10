// app/api/contact/route.ts
import { NextRequest, NextResponse } from "next/server";
import { resend, EMAIL_FROM, EMAIL_ADMIN } from "@/lib/resend";
import { z } from "zod";

const schema = z.object({
  name:    z.string().trim().min(2).max(100),
  email:   z.string().trim().email().max(255),
  phone:   z.string().trim().max(30).optional(),
  subject: z.string().trim().min(3).max(150),
  message: z.string().trim().min(10).max(2000),
});

// User-supplied text is interpolated into an HTML email sent to the admin, so
// it must be escaped — otherwise anyone can inject markup/links (phishing
// content) into an email that looks like it came from the site itself.
function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Strip CR/LF so a subject can never inject extra email headers.
function singleLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ");
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ success: false, error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ success: false, error: "Invalid form data." }, { status: 422 });
  }

  const { name, email, phone, subject, message } = parsed.data;

  try {
    const { error } = await resend.emails.send({
      from:    EMAIL_FROM,
      to:      [EMAIL_ADMIN],
      replyTo: email,
      subject: singleLine(`Contact form: ${subject}`),
      html: `
        <p><strong>From:</strong> ${escapeHtml(name)} (${escapeHtml(email)})${phone ? ` · ${escapeHtml(phone)}` : ""}</p>
        <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
        <hr/>
        <p>${escapeHtml(message).replace(/\n/g, "<br/>")}</p>
      `,
    });

    if (error) {
      console.error("[api/contact] Resend error:", error);
      return NextResponse.json(
        { success: false, error: "We couldn't send your message right now. Please try again or email us directly." },
        { status: 502 }
      );
    }
  } catch (err) {
    console.error("[api/contact] Unexpected send failure:", err);
    return NextResponse.json(
      { success: false, error: "We couldn't send your message right now. Please try again or email us directly." },
      { status: 502 }
    );
  }

  return NextResponse.json({ success: true });
}
