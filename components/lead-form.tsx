'use client'

import { useState } from 'react'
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
  // Keep only campaign labels and a path, never form values or raw query strings.
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [services, setServices] = useState<string[]>([])
  const [consentNonMarketing, setConsentNonMarketing] = useState(false)
  const [consentMarketing, setConsentMarketing] = useState(false)
  const [company, setCompany] = useState('') // honeypot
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
      const url = new URL(window.location.href)
      const label = (name: string) => {
        const value = url.searchParams.get(name) ?? ''
        return /^[a-zA-Z0-9_-]{1,80}$/.test(value) ? value : ''
      }
      const attribution = {
        landing_path: url.pathname,
        utm_source: label('utm_source'),
        utm_medium: label('utm_medium'),
        utm_campaign: label('utm_campaign'),
        utm_content: label('utm_content'),
      }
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
          tradeline_bank: tradeline?.bank ?? '',
          tradeline_limit: tradeline ? String(tradeline.limit) : '',
          tradeline_age: tradeline?.age ?? '',
          tradeline_price: tradeline ? String(tradeline.price) : '',
          page_url: url.origin + url.pathname,
          ...attribution,
          company,
        }),
      })
      if (!res.ok) throw new Error(`lead submit failed: ${res.status}`)
      trackEvent('assessment_submitted', { source: source ?? 'website_form', form_location: url.pathname })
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
              Check availability <ArrowRight className="ml-2 size-4" />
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
