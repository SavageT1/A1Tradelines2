import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight, Check, ShieldCheck } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { OrderCtaSection } from '@/components/order-cta-section'
import { JsonLd, faqSchema } from '@/components/json-ld'

export const metadata: Metadata = {
  title: 'How Much Do Tradelines Cost? Real Prices | A1 Tradelines',
  description:
    'Tradelines typically cost $250–$2,500 depending on age, limit, and reporting cycles. See what drives the price, what A1 Tradelines charges, and order online — no payment until your invoice.',
  alternates: { canonical: '/how-much-do-tradelines-cost' },
  openGraph: {
    title: 'How Much Do Tradelines Cost? | A1 Tradelines',
    description: 'Real tradeline price ranges, what drives cost, and how to order without overpaying.',
    url: '/how-much-do-tradelines-cost',
  },
}

const faqs = [
  {
    question: 'How much does a tradeline cost on average?',
    answer:
      'Most authorized-user tradelines sell for $250 to $2,500. Entry-level lines with smaller limits and younger age sit at the low end. Older accounts with high limits cost the most because they carry more history and utilization impact.',
  },
  {
    question: 'Why do tradeline prices vary so much?',
    answer:
      'Three things drive price: the age of the account, the credit limit, and how many reporting cycles are included. A 10-year-old account with a $30,000 limit costs far more than a 2-year-old account with a $5,000 limit. Lines that report for two or three cycles also cost more than single-cycle lines — and they are worth it, because a single month often is not enough time for the line to show up and be counted.',
  },
  {
    question: 'Are cheap tradelines worth it?',
    answer:
      'A lower-priced line can make sense if it is aged enough and reports to at least two bureaus. Be careful with the very cheapest offers: many only report for one cycle, report to one bureau, or come with no posting protection. If it never posts, the cheap line was the expensive one.',
  },
  {
    question: 'How much do A1 Tradelines cost?',
    answer:
      'A1 inventory is priced live and currently starts under $300, with most lines between $300 and $1,500 depending on age and limit. Every price includes 2–3 full reporting cycles and two-bureau posting protection: if your tradeline appears on fewer than two of your three credit reports by the end of the reporting window, you get a full refund.',
  },
  {
    question: 'Do I pay when I order?',
    answer:
      'No. You pick your tradeline and submit your order online. We confirm the spot is available, then email your invoice. No payment is collected until you receive that invoice, and no phone call is required.',
  },
]

const bands = [
  {
    range: '$250 – $500',
    title: 'Entry-level lines',
    body: 'Smaller limits, younger accounts. A reasonable starting point if you mainly need another positive account reporting.',
  },
  {
    range: '$500 – $1,000',
    title: 'Mid-range lines',
    body: 'Older accounts or higher limits. This is where most buyers land — meaningful age and limit without premium pricing.',
  },
  {
    range: '$1,000 – $2,500+',
    title: 'Premium aged lines',
    body: 'Long history, high limits. Priced for buyers preparing for a mortgage or large purchase who want the strongest profile they can get.',
  },
]

export default function CostPage() {
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <main className="min-h-screen bg-background text-foreground">
        <SiteHeader />

        <section className="mx-auto max-w-7xl px-6 pb-14 pt-16 lg:px-10 lg:pb-20 lg:pt-24">
          <div className="max-w-3xl">
            <p className="mb-6 font-mono text-sm uppercase tracking-[0.22em] text-primary">Tradeline pricing, explained</p>
            <h1 className="text-balance font-sans text-5xl font-semibold leading-[0.98] tracking-[-0.06em] sm:text-6xl lg:text-7xl">
              How much do <span className="text-primary">tradelines cost?</span>
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-7 text-muted-foreground">
              Most authorized-user tradelines cost <strong className="text-foreground">$250 to $2,500</strong>, depending on the account&apos;s age, credit limit, and how many reporting cycles are included. A1 Tradelines currently starts under $300 — and every line includes 2–3 full reporting cycles, not the single month most sellers give you.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="#order" className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90">
                Order your tradeline <ArrowUpRight className="ml-2 size-4" />
              </Link>
              <Link href="/inventory" className="inline-flex items-center justify-center rounded-full border border-border px-6 py-3 text-sm font-medium hover:bg-secondary">
                See live prices
              </Link>
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-secondary/40">
          <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
            <h2 className="text-3xl font-semibold tracking-[-0.04em] lg:text-4xl">What you should expect to pay</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {bands.map((band) => (
                <article key={band.range} className="border border-border bg-background p-6 lg:p-8">
                  <p className="font-mono text-sm uppercase tracking-widest text-primary">{band.range}</p>
                  <h3 className="mt-3 text-xl font-medium tracking-tight">{band.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{band.body}</p>
                </article>
              ))}
            </div>
            <p className="mt-6 text-sm leading-6 text-muted-foreground">
              Buy 2 tradelines, save $100 · Buy 3 or more, save $250.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="flex flex-col gap-10">
              <div>
                <h2 className="text-2xl font-semibold tracking-[-0.03em] lg:text-3xl">What drives the price</h2>
                <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground">
                  Age, limit, and reporting cycles. An older account carries more history. A higher limit helps utilization more. And cycles matter: a line that reports for two or three statement cycles has time to appear on your reports and be counted — a single-cycle line can disappear before a lender ever sees it.
                </p>
              </div>
              <div>
                <h2 className="text-2xl font-semibold tracking-[-0.03em] lg:text-3xl">The cheap-line trap</h2>
                <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground">
                  The lowest price is not always the best deal. Many bargain lines report to only one bureau, for one cycle, with no refund if they never post. Before you buy anywhere, ask three questions: How many cycles? Which bureaus? What happens if it does not post?
                </p>
              </div>
              <div>
                <h2 className="text-2xl font-semibold tracking-[-0.03em] lg:text-3xl">How ordering works at A1</h2>
                <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground">
                  Pick the exact tradeline from live inventory and submit your order — no payment now, no phone call, no SSN, no credit pull. We confirm the spot is available and email your invoice. That is the whole process.
                </p>
              </div>
            </div>
            <div className="h-fit border border-border bg-background p-6 lg:p-8">
              <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Every A1 tradeline includes</p>
              <ul className="mt-5 flex flex-col gap-4">
                {[
                  '2–3 full reporting cycles included',
                  'Two-bureau posting protection — full refund if fewer than two bureaus report',
                  'Live pricing, updated as inventory changes',
                  'No payment until your invoice arrives',
                  'No SSN needed and no credit pull to order',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-6">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" /> {item}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex items-start gap-3 border-t border-border pt-6 text-sm leading-6 text-muted-foreground">
                <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" />
                Credit improvement is not guaranteed and this is not credit repair. Results vary by profile and lender.
              </div>
            </div>
          </div>
        </section>

        <OrderCtaSection source="cost_page" />

        <section className="border-t border-border bg-secondary/30">
          <div className="mx-auto max-w-3xl px-6 py-16 lg:px-10 lg:py-24">
            <h2 className="text-3xl font-semibold tracking-[-0.04em] lg:text-4xl">Frequently asked questions</h2>
            <div className="mt-10 flex flex-col divide-y divide-border border-y border-border">
              {faqs.map((faq) => (
                <div key={faq.question} className="py-6">
                  <h3 className="text-lg font-medium tracking-tight">{faq.question}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <SiteFooter />
      </main>
    </>
  )
}
