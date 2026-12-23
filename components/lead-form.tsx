'use client'

import { useEffect, useState } from 'react'
import { ArrowRight, Loader2 } from 'lucide-react'
import { site } from '@/lib/site'
import { trackEvent } from '@/lib/analytics'
import type { SelectedTradeline } from '@/components/booking-modal'

// Native A1 lead form — replaces the GoHighLevel iframe embed, whose
// platform-injected Turnstile silently killed submissions and whose
// lazy-loaded iframe rendered blank inside the modal on mobile.
// Submits to /api/lead, which forwards to a GoHighLevel inbound-webhook
// workflow that creates the contact, opportunity, and lead alert.

const SERVICES = [
  'Credit Report Evaluation',
  'BUY Tradelines',
  'SELL Your Tradelines',
  'Personal Credit Consulting',
  'Business Credit Consulting',
  'ALL',
]

type InventoryOption = {
  id: string
  lender: string
  limit: number
  price: number
  accountAge: string
  cycles: number
  spots: number
}

const usd = (n: number) => `$${n.toLocaleString('en-US')}`

const inputClass =
  'w-full rounded-lg border border-border bg-white px-4 py-3 text-base text-neutral-900 placeholder:text-neutral-500 outline-none transition-shadow focus:border-primary focus:ring-2 focus:ring-primary/30'
const labelClass = 'mb-1.5 block text-sm font-semibold text-neutral-900'

export function LeadForm({
  answers,
  tradeline,
  source,
}: {
  answers?: Record<string, string>
  tradeline?: SelectedTradeline
  source?: string
}) {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [services, setServices] = useState<string[]>([])
  const [consentNonMarketing, setConsentNonMarketing] = useState(false)
  const [consentMarketing, setConsentMarketing] = useState(false)
  const [company, setCompany] = useState('') // honeypot
  const [options, setOptions] = useState<InventoryOption[]>([])
  const [pickedId, setPickedId] = useState('')

  // Order picker: when no tradeline was pre-selected (homepage/contact form),
  // load live inventory so the customer can choose exactly which tradeline
  // they want to order. Checkout = submit the order; invoice comes by email.
  useEffect(() => {
    if (tradeline) return
    let cancelled = false
    fetch('/api/inventory')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (cancelled || !data?.tradelines) return
        const list = (data.tradelines as InventoryOption[])
          .filter((t) => t.spots > 0)
          .sort((a, b) => a.price - b.price)
        setOptions(list)
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [tradeline])

  const picked = options.find((o) => o.id === pickedId)
  const orderTradeline = tradeline
    ? {
        bank: tradeline.bank,
        limit: tradeline.limit,
        age: tradeline.age,
        price: tradeline.price,
        id: '',
      }
    : picked
      ? {
          bank: picked.lender,
          limit: picked.limit,
          age: picked.accountAge,
          price: picked.price,
          id: picked.id,
        }
      : undefined
  const isOrder = Boolean(orderTradeline)
  const [status, setStatus] = useState<'idle' | 'sending' | 'error'>('idle')
  const [error, setError] = useState('')

  const toggleService = (service: string) =>
    setServices((prev) =>
      prev.includes(service) ? prev.filter((s) => s !== service) : [...prev, service],
    )

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (status === 'sending') return

    const digits = phone.replace(/\D/g, '')
    if (!fullName.trim()) return setError('Please enter your full name.')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      return setError('Please enter a valid email address.')
    if (digits.length < 10) return setError('Please enter a valid phone number.')

    setError('')
    setStatus('sending')
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          services_requested: services.join(', '),
          sms_consent_nonmarketing: consentNonMarketing ? 'yes' : 'no',
          sms_consent_marketing: consentMarketing ? 'yes' : 'no',
          source: 'A1 Website Form',
          quiz_goal: answers?.goal ?? '',
          quiz_timeline: answers?.timeline ?? '',
          quiz_budget: answers?.budget ?? '',
          tradeline_bank: orderTradeline?.bank ?? '',
          tradeline_limit: orderTradeline ? String(orderTradeline.limit) : '',
          tradeline_age: orderTradeline?.age ?? '',
          tradeline_price: orderTradeline ? String(orderTradeline.price) : '',
          tradeline_id: orderTradeline?.id ?? '',
          tradeline_requested: orderTradeline
            ? `${orderTradeline.bank} — ${usd(orderTradeline.limit)} limit · ${orderTradeline.age} old · ${usd(orderTradeline.price)}`
            : '',
          order_type: isOrder ? 'Order — send invoice' : 'Check availability',
          page_url: window.location.href,
          company,
        }),
      })
      if (!res.ok) throw new Error(`lead submit failed: ${res.status}`)
      trackEvent('assessment_submitted', { source: source ?? 'website_form' })
      window.location.assign('/booking-confirmed')
    } catch {
      setStatus('error')
      setError(
        `Something went wrong sending your request. Please try again, or call or text us at ${site.phone}.`,
      )
    }
  }

  return (
    <div className="rounded-2xl border border-border bg-[#FAFAF7] p-6 sm:p-8">
      <form onSubmit={onSubmit} noValidate className="grid gap-5">
        <div>
          <label htmlFor="lead-full-name" className={labelClass}>
            Full Name <span className="text-primary">*</span>
          </label>
          <input
            id="lead-full-name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className={inputClass}
            required
          />
        </div>

        <div>
          <label htmlFor="lead-email" className={labelClass}>
            Email <span className="text-primary">*</span>
          </label>
          <input
            id="lead-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass}
            required
          />
        </div>

        <div>
          <label htmlFor="lead-phone" className={labelClass}>
            Phone <span className="text-primary">*</span>
          </label>
          <input
            id="lead-phone"
            type="tel"
            autoComplete="tel"
            placeholder="(555) 555-5555"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className={inputClass}
            required
          />
        </div>

        {!tradeline && (
          <div>
            <label htmlFor="lead-tradeline" className={labelClass}>
              Which tradeline do you want?
            </label>
            <select
              id="lead-tradeline"
              value={pickedId}
              onChange={(e) => setPickedId(e.target.value)}
              className={inputClass}
            >
              <option value="">Not sure yet — help me choose</option>
              {options.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.lender} — {usd(o.limit)} limit · {o.accountAge} old · {usd(o.price)} ·{' '}
                  {o.cycles} cycles
                </option>
              ))}
            </select>
            <p className="mt-1.5 text-xs leading-5 text-neutral-600">
              {options.length > 0
                ? 'Live inventory, lowest price first. No payment now — submit your order and we email your invoice after confirming availability.'
                : 'No payment now — submit your order and we email your invoice after confirming availability.'}
            </p>
          </div>
        )}

        <fieldset>
          <legend className={labelClass}>Services Requested</legend>
          <div className="grid gap-2.5">
            {SERVICES.map((service) => (
              <label
                key={service}
                className="flex cursor-pointer items-center gap-3 text-[15px] font-medium text-neutral-900"
              >
                <input
                  type="checkbox"
                  checked={services.includes(service)}
                  onChange={() => toggleService(service)}
                  className="size-5 shrink-0 accent-primary"
                />
                {service}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="grid gap-3 border-t border-border pt-5">
          <label className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-neutral-800">
            <input
              type="checkbox"
              checked={consentNonMarketing}
              onChange={(e) => setConsentNonMarketing(e.target.checked)}
              className="mt-1 size-5 shrink-0 accent-primary"
            />
            <span>
              I consent to receive non-marketing text messages from A1 Tradelines about account
              updates, scheduling, and appointment reminders. Message frequency varies. Message
              &amp; data rates may apply. Reply HELP for help or STOP to opt out.
            </span>
          </label>
          <label className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-neutral-800">
            <input
              type="checkbox"
              checked={consentMarketing}
              onChange={(e) => setConsentMarketing(e.target.checked)}
              className="mt-1 size-5 shrink-0 accent-primary"
            />
            <span>
              I consent to receive marketing and promotional text messages from A1 Tradelines.
              Message frequency varies. Message &amp; data rates may apply. Reply HELP for help
              or STOP to opt out.
            </span>
          </label>
        </div>

        {/* Honeypot: hidden from people, catches bots. */}
        <input
          type="text"
          name="company"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />

        {error && (
          <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={status === 'sending'}
          className="inline-flex w-full items-center justify-center rounded-full bg-primary px-6 py-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === 'sending' ? (
            <>
              Sending <Loader2 className="ml-2 size-4 animate-spin" />
            </>
          ) : (
            <>
              {isOrder ? 'Submit my order' : 'Check availability'}{' '}
              <ArrowRight className="ml-2 size-4" />
            </>
          )}
        </button>

        <p className="text-center text-xs text-neutral-600">
          <a href="/privacy-policy" className="underline underline-offset-2 hover:text-neutral-900">
            Privacy Policy
          </a>{' '}
          |{' '}
          <a href="/terms" className="underline underline-offset-2 hover:text-neutral-900">
            Terms of Service
          </a>
        </p>
      </form>
    </div>
  )
}
