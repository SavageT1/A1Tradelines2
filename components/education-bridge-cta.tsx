import Link from 'next/link'
import { ArrowUpRight, TrendingUp } from 'lucide-react'

/**
 * Bridge block for education pages: carries readers who arrived to learn
 * into the commerce surfaces — live inventory and the impact simulator.
 */
export function EducationBridgeCta() {
  return (
    <section className="border-t border-border">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <p className="font-mono text-sm uppercase tracking-[0.22em] text-primary">Ready when you are</p>
        <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-[-0.04em] lg:text-4xl">
          See what&rsquo;s available — and what it could do for your score.
        </h2>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/#inventory"
            className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            See live tradelines <ArrowUpRight className="ml-2 size-4" />
          </Link>
          <Link
            href="/simulator"
            className="inline-flex items-center justify-center rounded-full border border-border px-6 py-3 text-sm font-medium transition-colors hover:bg-secondary"
          >
            <TrendingUp className="mr-2 size-4 text-primary" /> Estimate your boost
          </Link>
        </div>
      </div>
    </section>
  )
}
