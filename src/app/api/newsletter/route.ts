import { NextResponse } from 'next/server';

interface NewsletterPayload {
  email?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as NewsletterPayload;
    const email = typeof body.email === 'string' ? body.email.trim().slice(0, 254) : '';

    if (!email || !EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { ok: false, message: 'Please enter a valid email address.' },
        { status: 400 },
      );
    }

    const webhookUrl = process.env.NEWSLETTER_WEBHOOK_URL;
    if (webhookUrl) {
      const webhookRes = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(8000),
        body: JSON.stringify({
          email,
          source: 'nexa-newsletter',
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!webhookRes.ok) {
        return NextResponse.json(
          { ok: false, message: 'Unable to complete subscription right now.' },
          { status: 502 },
        );
      }
    }

    return NextResponse.json({
      ok: true,
      message: 'Thanks for subscribing! Watch your inbox for our next monthly growth briefing.',
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: 'Invalid request payload.' },
      { status: 400 },
    );
  }
}
