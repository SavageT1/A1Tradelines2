import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'

const title = 'What Is a Tradeline? An Authorized-User Explainer'
const description =
  'A plain-English explanation of authorized-user tradelines: how they work, how they can appear on a credit report, and what they cannot guarantee.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/blog/what-is-a-tradeline' },
  openGraph: {
    title,
    description,
    url: '/blog/what-is-a-tradeline',
    siteName: 'A1 Tradelines',
    type: 'article',
    publishedTime: '2026-11-30',
  },
  twitter: { card: 'summary_large_image', title, description },
}

export default function WhatIsATradelinePage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <article className="mx-auto max-w-3xl px-6 pb-20 pt-12 lg:pb-28 lg:pt-16">
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
          <ArrowLeft className="size-4" /> All articles
        </Link>

        <header className="border-b border-border pb-10 pt-10">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">Credit basics · 4 min read</p>
          <h1 className="mt-5 text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.055em] sm:text-5xl">
            What is a tradeline?
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            A tradeline is a credit account that appears on your credit report. Authorized-user tradelines are one
            way people add an account's history to their own report. Here is how they work, and what they cannot do.
          </p>
          <p className="mt-5 text-sm text-muted-foreground">November 30, 2026</p>
        </header>

        <div className="mt-10 space-y-6 text-lg leading-8">
          <h2 className="pt-4 text-2xl font-semibold tracking-tight">The basic idea</h2>
          <p>
            Every credit account reported to the bureaus is a tradeline. When an account owner adds someone as an
            authorized user, the issuer may report that account on the added person's credit file too. Depending on the
            issuer's reporting practices, the account's age, limit, balance history, and payment history can then show
            up on that report.
          </p>

          <h2 className="pt-4 text-2xl font-semibold tracking-tight">Authorized user is not the same as co-signer</h2>
          <p>
            An authorized user can use the card, but the account owner stays responsible for the debt. This is the
            main reason tradelines are often discussed as a credit-profile tool rather than a loan. Read the terms
            of any arrangement before you agree to it.
          </p>

          <h2 className="pt-4 text-2xl font-semibold tracking-tight">What can affect how it shows up</h2>
          <ul className="list-disc space-y-3 pl-6">
            <li>Whether the issuer reports authorized-user accounts to each bureau at all.</li>
            <li>How old the account is, and the length of its history.</li>
            <li>The credit limit and the reported balance compared with that limit.</li>
            <li>Whether the payments are reported on time.</li>
          </ul>
          <p>
            Scoring models weigh these factors differently, and each bureau may have different information. Results
            vary by profile, and no specific score change is guaranteed.
          </p>

          <h2 className="pt-4 text-2xl font-semibold tracking-tight">What a tradeline cannot do</h2>
          <p>
            A tradeline cannot erase accurate negative information, and it does not replace on-time payments on your
            own accounts. It is not credit repair and it is not financial advice. If you are considering one, check
            your own credit reports first so you know what is already there.
          </p>

          <div className="mt-12 flex flex-col gap-4 border border-primary/30 bg-primary/5 p-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-medium">Want to see what is available and what it would look like?</p>
            <Link href="/contact" className="inline-flex shrink-0 items-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground">
              Find my fit in 60 seconds <ArrowUpRight className="ml-2 size-4" />
            </Link>
          </div>
        </div>

        <p className="mt-12 text-xs leading-5 text-muted-foreground">
          Educational content for general information only. Tradelines are authorized-user credit lines. Results vary by
          profile, and credit improvement is not guaranteed. This is not credit repair or financial advice.
        </p>
      </article>

      <SiteFooter />
    </main>
  )
}
