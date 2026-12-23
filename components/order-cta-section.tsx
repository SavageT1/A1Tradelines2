import { LeadForm } from '@/components/lead-form'

/**
 * Order-by-invoice form section for buyer-intent pages
 * (inventory, aged-tradelines, tradelines). GA4 Dec 2026 showed
 * these pages produce nearly all key events while the order form
 * only lived on the homepage, so the form now sits where buyers land.
 */
export function OrderCtaSection({ source }: { source: string }) {
  return (
    <section id="order" className="border-t border-border bg-secondary/30">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-10 lg:py-24">
        <div>
          <p className="font-mono text-sm uppercase tracking-[0.22em] text-primary">Order your tradeline</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-[-0.05em] lg:text-5xl">Pick your tradeline. Submit your order.</h2>
          <p className="mt-5 max-w-md text-base leading-7 text-muted-foreground">
            Choose the exact tradeline you want and submit your order — no payment now, no phone call. We confirm the spot is available, then email your invoice to complete the order.
          </p>
          <p className="mt-4 max-w-md text-sm leading-6 text-muted-foreground">
            No SSN needed · No credit pull · Takes 60 seconds
          </p>
        </div>
        <LeadForm source={source} />
      </div>
    </section>
  )
}
