import type { Metadata } from 'next'
import { LegalPage } from '@/components/legal-page'

export const metadata: Metadata = {
  title: 'Refund Policy & Two-Bureau Posting Protection',
  description:
    'A1 Tradelines refunds the price of a tradeline if fewer than two of Experian, Equifax and TransUnion report it within the listed reporting window.',
  alternates: { canonical: '/refund-policy' },
}

export default function Page() {
  return (
    <LegalPage
      content={{
        title: 'Refund policy & posting protection',
        updated: 'December 19, 2026',
        intro:
          'We check each purchased tradeline separately. Posting protection covers your credit reports from Experian, Equifax and TransUnion.',
        sections: [
          { heading: 'When you get a full refund', body: ['If your tradeline appears on only one or none of those reports by the end of the reporting window shown on your listing, we will refund the full price you paid for that tradeline.'] },
          { heading: 'When the posting requirement is met', body: ['If your tradeline appears on reports from any two or all three bureaus within that window, the tradeline has posted as described. No refund is due under posting protection.', 'For example, if Experian and TransUnion report your tradeline, the requirement is met even if Equifax does not report it. Any pair counts.'] },
          { heading: 'What counts as posting?', body: ['The authorized-user account must appear on your credit report at each bureau being counted. Multiple entries at one bureau count as one bureau.'] },
          { heading: 'How to make a claim', body: ['Contact us by phone or email within the claim window described in your purchase agreement. We may ask for current credit reports to verify which bureaus show the account. We issue refunds to your original payment method.'] },
          { heading: 'What posting protection covers', body: ['Posting protection covers whether the account appears on your reports. It does not guarantee a credit score change, loan approval or any other financial outcome.', 'Posting protection does not apply if the buyer supplied inaccurate account information.'] },
          { heading: 'Questions', body: ['If you have any questions about this policy, contact us before you purchase and we will walk you through the details.'] },
        ],
      }}
    />
  )
}
