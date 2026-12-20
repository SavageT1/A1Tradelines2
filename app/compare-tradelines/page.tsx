import Link from 'next/link'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { LeadForm } from '@/components/lead-form'

export const metadata = {
  title: 'How to compare aged tradelines | Free worksheet',
  description: 'Compare total price, placement length, reporting windows and refund terms side by side before you decide. Print a free two-offer worksheet.',
  alternates: { canonical: '/compare-tradelines' },
}

export default function Compare() {
  return <>
    <div className="print:hidden"><SiteHeader /></div>
    <main className="mx-auto max-w-3xl px-6 py-16 space-y-7 leading-7 print:py-0">
      <p className="text-primary font-semibold">A1 Tradelines / Buyer resources</p>
      <h1 className="text-4xl font-semibold tracking-tight">How do you compare aged tradelines?</h1>
      <p>Start with two different clocks. Account age tells you when the card was opened. Placement length tells you how long the agreement keeps you listed as an authorized user. A ten-year-old account does not give you a ten-year placement.</p>
      <h2 className="text-2xl font-semibold">What does each billing cycle cost?</h2>
      <p>Divide the total price by the number of included cycles. For example, a hypothetical $450 placement for two cycles costs $225 per cycle. A $300 single cycle costs less upfront but $75 more per cycle. This compares fees only. It cannot predict reporting or a score change.</p>
      <p>Print this worksheet and fill it in from the written terms. Leave your account numbers and personal details off the page.</p>
      <table className="w-full text-left text-sm">
        <thead><tr><th className="w-1/2 py-3">What to verify</th><th>Offer A</th><th>Offer B</th></tr></thead>
        <tbody>{['Total price including fees', 'Opening date and credit limit', 'Balance and date last updated', 'Included billing cycles', 'Cost per cycle', 'Order cutoff and estimated reporting window', 'Removal date or conditions', 'If reporting fails: deadline, proof and remedy'].map(label =>
          <tr className="border-y" key={label}><th scope="row" className="py-3 pr-3 font-medium">{label}</th><td className="border-x" /><td className="border-r" /></tr>)}</tbody>
      </table>
      <section className="space-y-5 print:hidden">
        <h2 className="text-2xl font-semibold">Before placing an order</h2>
        <p>Read the <Link className="underline" href="/aged-tradelines">aged tradelines guide</Link>, check <Link className="underline" href="/pricing">pricing</Link> and compare the <Link className="underline" href="/refund-policy">refund terms</Link>. If a date or fee is missing, ask for clarification before paying.</p>
        <Link className="inline-block rounded-full bg-primary px-6 py-3 text-primary-foreground" href="/inventory">Compare available tradelines</Link>
        <h2 className="text-2xl font-semibold">Ask A1 about an offer</h2>
        <LeadForm source="compare-tradelines" />
      </section>
    </main>
    <div className="print:hidden"><SiteFooter /></div>
  </>
}
