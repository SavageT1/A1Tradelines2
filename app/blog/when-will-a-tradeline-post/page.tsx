import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'

const title = 'When Will a Tradeline Post? What to Expect'
const description = 'How tradeline reporting timing works, why it varies between accounts, and how to check whether an authorized-user account has appeared on your credit reports.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/blog/when-will-a-tradeline-post' },
  openGraph: { title, description, url: '/blog/when-will-a-tradeline-post', siteName: 'A1 Tradelines', type: 'article', publishedTime: '2026-11-30' },
  twitter: { card: 'summary_large_image', title, description },
}

export default function Page() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <article className="mx-auto max-w-3xl px-6 pb-20 pt-12 lg:pb-28 lg:pt-16">
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
          <ArrowLeft className="size-4" /> All articles
        </Link>
        <header className="border-b border-border pb-10 pt-10">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">Expectations · 3 min read</p>
          <h1 className="mt-5 text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.055em] sm:text-5xl">{title}</h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">A tradeline does not appear the day you are added. Reporting depends on the card issuer's schedule. Here is what to expect and how to check.</p>
          <p className="mt-5 text-sm text-muted-foreground">November 30, 2026</p>
        </header>
        <div className="mt-10 space-y-6 text-lg leading-8">
          <h2 className="pt-4 text-2xl font-semibold tracking-tight">Why timing varies</h2>
          <p>Card issuers report account information to the bureaus on their own schedule, usually tied to the statement closing date. Some issuers report every month. Others report less often, and some do not report authorized-user accounts at all. That is why two accounts added on the same day can show up at different times.</p>
          <h2 className="pt-4 text-2xl font-semibold tracking-tight">What to expect</h2>
          <p>In most cases, wait at least one full statement cycle before checking. Many accounts show within one or two cycles. If nothing appears after a few cycles, the issuer may not report that account to the bureau you checked. Raise that with the seller before assuming the account is missing.</p>
          <h2 className="pt-4 text-2xl font-semibold tracking-tight">How to check your reports</h2>
          <p>You can get your free reports from all three bureaus at <a href="https://www.annualcreditreport.com" className="text-primary underline underline-offset-4" target="_blank" rel="noopener noreferrer">AnnualCreditReport.com</a>, the official free source. Check each bureau separately, because an account can appear on one report and not another.</p>
          <h2 className="pt-4 text-2xl font-semibold tracking-tight">What to look for</h2>
          <ul className="list-disc space-y-3 pl-6">
            <li>The account listed as "authorized user," with the open date and limit.</li>
            <li>The reported balance, and whether it matches the statement.</li>
            <li>The payment history, which should show each month as reported.</li>
          </ul>
          <p>If an account does not show after the expected window, write down the date you were added and contact the seller. Reporting problems are easier to resolve with dates and screenshots.</p>
          <div className="mt-12 flex flex-col gap-4 border border-primary/30 bg-primary/5 p-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-medium">Have questions about your options? Find your fit in about a minute.</p>
            <Link href="/contact" className="inline-flex shrink-0 items-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground">
              Find my fit in 60 seconds <ArrowUpRight className="ml-2 size-4" />
            </Link>
          </div>
        </div>
        <p className="mt-12 text-xs leading-5 text-muted-foreground">
          Educational content for general information only. Tradelines are authorized-user credit lines. Results vary by profile, and credit improvement is not guaranteed. This is not credit repair or financial advice.
        </p>
      </article>
      <SiteFooter />
    </main>
  )
}
