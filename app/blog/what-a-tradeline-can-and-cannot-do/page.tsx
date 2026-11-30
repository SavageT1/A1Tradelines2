import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'

const title = 'What a Tradeline Can and Cannot Do'
const description = 'Realistic expectations for authorized-user tradelines: what they may do for a credit profile, what they cannot do, and why lenders and scoring models may discount them.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/blog/what-a-tradeline-can-and-cannot-do' },
  openGraph: { title, description, url: '/blog/what-a-tradeline-can-and-cannot-do', siteName: 'A1 Tradelines', type: 'article', publishedTime: '2026-11-30' },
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
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">Expectations · 4 min read</p>
          <h1 className="mt-5 text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.055em] sm:text-5xl">{title}</h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">Set realistic expectations before you buy. Here is what a tradeline may do for a credit profile, what it cannot do, and why the outcome is never guaranteed.</p>
          <p className="mt-5 text-sm text-muted-foreground">November 30, 2026</p>
        </header>
        <div className="mt-10 space-y-6 text-lg leading-8">
          <h2 className="pt-4 text-2xl font-semibold tracking-tight">What a tradeline may do</h2>
          <p>An authorized-user account can add reported history to your credit file. Depending on the account's age, limit, and payment history, it may affect factors scoring models consider, such as length of history and amounts owed. The effect is different for every profile.</p>
          <h2 className="pt-4 text-2xl font-semibold tracking-tight">What a tradeline cannot do</h2>
          <ul className="list-disc space-y-3 pl-6">
            <li>It cannot remove accurate negative information from your reports.</li>
            <li>It cannot replace on-time payments on your own accounts.</li>
            <li>It cannot guarantee a specific score or a loan approval.</li>
          </ul>
          <h2 className="pt-4 text-2xl font-semibold tracking-tight">Why lenders and scoring models may discount it</h2>
          <p>Scoring models are designed to reduce the weight of authorized-user accounts that look artificially placed. FICO 8 and later versions include filters for this, and FICO 10 and FICO 10T weight authorized-user tradelines lower than older models did. Some lenders also review whether an applicant's accounts look purchased. Industry research from <a href="https://resources.sentilink.com/blog/authorized-user-marketplaces" className="text-primary underline underline-offset-4" target="_blank" rel="noopener noreferrer">SentiLink</a> and guidance from <a href="https://www.experian.com/blogs/ask-experian/are-buying-tradelines-legal/" className="text-primary underline underline-offset-4" target="_blank" rel="noopener noreferrer">Experian</a> both describe this scrutiny.</p>
          <h2 className="pt-4 text-2xl font-semibold tracking-tight">What this means for you</h2>
          <p>Treat a tradeline as one piece of a credit plan, not a shortcut. Pay your own bills on time, keep balances low, and check your reports regularly. If you want a clear picture of your options, start with a review of your own reports.</p>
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
