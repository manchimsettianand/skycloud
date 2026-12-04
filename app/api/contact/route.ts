import { NextResponse } from 'next/server';
import { z } from 'zod';

const schema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(120),
  organization: z.string().trim().max(120).optional().default(''),
  topic: z.enum(['Partnership enquiry','Investor enquiry','Technology / research','Media enquiry','Other']),
  message: z.string().trim().min(20).max(4000),
  website: z.string().max(200).optional().default(''),
});

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get('content-length') || 0);
  if (contentLength > 12_000) return NextResponse.json({ error: 'Request is too large.' }, { status: 413 });
  let raw: unknown;
  try { raw = await request.json(); } catch { return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 }); }
  const parsed = schema.safeParse(raw);
  if (!parsed.success) return NextResponse.json({ error: 'Please check the form fields and try again.' }, { status: 400 });
  const { name, email, organization, topic, message, website } = parsed.data;
  // Honeypot: silently accept automated submissions without sending email.
  if (website) return NextResponse.json({ ok: true });

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL || 'manchimsettianand2004@gmail.com';
  if (!apiKey || !from) return NextResponse.json({ error: 'The contact service is not configured yet. Please email us directly.' }, { status: 503 });

  const safe = (value: string) => value.replace(/[<>]/g, '');
  const emailResponse = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `[SkyCloud website] ${topic} — ${safe(name)}`,
      text: `New enquiry from the SkyCloud website\n\nName: ${safe(name)}\nEmail: ${safe(email)}\nOrganization: ${safe(organization || 'Not provided')}\nEnquiry type: ${topic}\n\nMessage:\n${safe(message)}\n`,
    }),
  });
  if (!emailResponse.ok) {
    return NextResponse.json({ error: 'We could not deliver your enquiry right now. Please email us directly.' }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
