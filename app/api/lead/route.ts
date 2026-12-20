import { NextResponse } from 'next/server'

// Native lead capture: forwards the website form submission to a
// GoHighLevel inbound-webhook workflow ("A1 Website Form (Native)")
// that creates/updates the contact, opens an opportunity in the
// A1 Tradelines Lead Pipeline, emails the lead alert, and sends the
// welcome email. The webhook URL lives only in the server environment
// (GHL_LEAD_WEBHOOK_URL) — never in client code or the repo.

const FIELDS = [
  'full_name',
  'email',
  'phone',
  'services_requested',
  'sms_consent_nonmarketing',
  'sms_consent_marketing',
  'source',
  'quiz_goal',
  'quiz_timeline',
  'quiz_budget',
  'tradeline_bank',
  'tradeline_limit',
  'tradeline_age',
  'tradeline_price',
  'page_url',
  'landing_path',
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
] as const

export async function POST(request: Request) {
  let body: Record<string, unknown>
  try {
    body = (await request.json()) as Record<string, unknown>
  } catch {
    return NextResponse.json({ ok: false, error: 'invalid_json' }, { status: 400 })
  }

  // Honeypot: bots fill the hidden "company" field. Pretend success.
  if (typeof body.company === 'string' && body.company.trim() !== '') {
    return NextResponse.json({ ok: true })
  }

  const payload: Record<string, string> = {}
  for (const field of FIELDS) {
    const value = body[field]
    payload[field] = typeof value === 'string' ? value.slice(0, 500) : ''
  }

  const digits = payload.phone.replace(/\D/g, '')
  if (
    !payload.full_name.trim() ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email.trim()) ||
    digits.length < 10
  ) {
    return NextResponse.json({ ok: false, error: 'validation' }, { status: 400 })
  }
  if (!payload.source) payload.source = 'A1 Website Form'

  const webhookUrl = process.env.GHL_LEAD_WEBHOOK_URL
  if (!webhookUrl) {
    return NextResponse.json({ ok: false, error: 'not_configured' }, { status: 503 })
  }

  try {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(10_000),
    })
    if (!res.ok) {
      return NextResponse.json({ ok: false, error: 'upstream' }, { status: 502 })
    }
  } catch {
    return NextResponse.json({ ok: false, error: 'upstream' }, { status: 502 })
  }

  return NextResponse.json({ ok: true })
}
