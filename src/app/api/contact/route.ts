import { NextResponse } from 'next/server';

interface ContactPayload {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  budget?: string;
  message?: string;
  source?: string;
  websiteConfirm?: string;
  startedAt?: number;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RATE_LIMIT_WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 5;
const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipHits.get(ip) ?? []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    ipHits.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipHits.set(ip, timestamps);
  return false;
}

export async function POST(request: Request) {
  try {
    const clientIp =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      request.headers.get('x-real-ip') ||
      'unknown';

    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        { ok: false, message: 'Too many requests. Please wait a minute before trying again.' },
        { status: 429 },
      );
    }

    const body = (await request.json()) as ContactPayload;

    // Honeypot check: bots filling hidden field get a quiet simulated success without forwarding
    if (typeof body.websiteConfirm === 'string' && body.websiteConfirm.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        message: 'Thank you! Your request has been received.',
      });
    }

    // Time-trap check (< 800ms submission is almost certainly automated)
    if (typeof body.startedAt === 'number' && Date.now() - body.startedAt < 800) {
      return NextResponse.json(
        { ok: false, message: 'Please review your details and submit again.' },
        { status: 400 },
      );
    }

    const name = typeof body.name === 'string' ? body.name.trim().slice(0, 120) : '';
    const email = typeof body.email === 'string' ? body.email.trim().slice(0, 254) : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim().slice(0, 32) : '';
    const company = typeof body.company === 'string' ? body.company.trim().slice(0, 240) : '';
    const budget = typeof body.budget === 'string' ? body.budget.trim().slice(0, 80) : '';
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
          phone,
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
      message: 'Audit request received! Our strategy team will reply within 1 business day.',
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: 'Invalid request payload.' },
      { status: 400 },
    );
  }
}
