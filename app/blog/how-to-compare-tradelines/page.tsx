import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'

const title = 'How to Compare Tradelines: 5 Details That Matter'
const description = 'How to compare authorized-user tradelines by account age, credit limit, utilization, bureau reporting, and posting timing, and what to ask before you buy.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/blog/how-to-compare-tradelines' },
  openGraph: { title, description, url: '/blog/how-to-compare-tradelines', siteName: 'A1 Tradelines', type: 'article', publishedTime: '2026-11-30' },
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
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">Buying guide · 5 min read</p>
          <h1 className="mt-5 text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.055em] sm:text-5xl">{title}</h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">Tradelines differ in ways that matter. Here are the five details to compare, and the questions to ask the seller before you buy.</p>
          <p className="mt-5 text-sm text-muted-foreground">November 30, 2026</p>
        </header>
        <div className="mt-10 space-y-6 text-lg leading-8">
          <h2 className="pt-4 text-2xl font-semibold tracking-tight">1. Account age</h2>
          <p>Older accounts have a longer reported history. Scoring models consider length of credit history, so age is one of the first things to compare. Ask for the account's open date, not just a rounded number of years.</p>
          <h2 className="pt-4 text-2xl font-semibold tracking-tight">2. Credit limit</h2>
          <p>The limit shows how much credit the account can carry. Pair it with the reported balance. A high limit with a low balance tells a different story than a limit that is almost fully used.</p>
          <h2 className="pt-4 text-2xl font-semibold tracking-tight">3. Utilization</h2>
          <p>Utilization is the balance divided by the limit. Ask what balance is currently reported and how it has moved over recent statement cycles. Low, steady utilization is easier to explain than a sudden change.</p>
          <h2 className="pt-4 text-2xl font-semibold tracking-tight">4. Bureau reporting</h2>
          <p>Find out which bureaus the account reports to: Experian, Equifax, TransUnion, or some mix. An account that reports to only one bureau is a different product from one that reports to all three. Get that answer in writing.</p>
          <h2 className="pt-4 text-2xl font-semibold tracking-tight">5. Timing and posting terms</h2>
          <p>Ask how and when the account posts, and what your purchase agreement says if it does not post. Read the posting terms in the purchase agreement before you pay.</p>
          <h2 className="pt-4 text-2xl font-semibold tracking-tight">Questions to ask any seller</h2>
          <ul className="list-disc space-y-3 pl-6">
            <li>Which bureaus does this account report to, and can you show it?</li>
            <li>What is the open date and the current limit?</li>
            <li>What is the reported balance, and how has it moved over recent cycles?</li>
            <li>What is the posting guarantee, and what does it cover?</li>
            <li>Can I read the full purchase agreement before paying?</li>
          </ul>
          <p>Good sellers answer these questions in writing without pressure. If a seller pushes you to pay before you have the answers, slow down.</p>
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
