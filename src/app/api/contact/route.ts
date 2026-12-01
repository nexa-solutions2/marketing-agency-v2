import { NextResponse } from 'next/server';

interface ContactPayload {
  name?: string;
  email?: string;
  company?: string;
  budget?: string;
  message?: string;
  source?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = typeof body.name === 'string' ? body.name.trim().slice(0, 120) : '';
    const email = typeof body.email === 'string' ? body.email.trim().slice(0, 254) : '';
    const company = typeof body.company === 'string' ? body.company.trim().slice(0, 160) : '';
    const budget = typeof body.budget === 'string' ? body.budget.trim().slice(0, 64) : '';
    const message = typeof body.message === 'string' ? body.message.trim().slice(0, 2000) : '';
    const source = typeof body.source === 'string' ? body.source.trim().slice(0, 120) : 'nexa-growth-audit';

    if (!name || name.length < 2) {
      return NextResponse.json(
        { ok: false, message: 'Please enter your name.' },
        { status: 400 },
      );
    }

    if (!email || !EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { ok: false, message: 'Please enter a valid work email address.' },
        { status: 400 },
      );
    }

    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    if (webhookUrl) {
      const webhookRes = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(8000),
        body: JSON.stringify({
          name,
          email,
          company,
          budget,
          message,
          source,
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!webhookRes.ok) {
        return NextResponse.json(
          { ok: false, message: 'Unable to submit your request right now.' },
          { status: 502 },
        );
      }
    }

    return NextResponse.json({
      ok: true,
      message: 'Growth audit request received! Our strategy team will reply within 1 business day.',
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: 'Invalid request payload.' },
      { status: 400 },
    );
  }
}
