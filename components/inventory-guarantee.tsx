import { ShieldCheck } from 'lucide-react'

export function InventoryGuarantee() {
  return (
    <div className="mt-8 flex items-start gap-3 border border-primary/30 bg-primary/5 p-6 text-sm leading-6 text-muted-foreground">
      <ShieldCheck className="mt-0.5 size-5 shrink-0 text-primary" />
      <span>If your tradeline appears on fewer than two of your three credit reports by the end of the listed reporting window, we will refund the full price you paid for that tradeline. If it appears on any two or all three reports from Experian, Equifax and TransUnion, no refund is due under posting protection.</span>
    </div>
  )
}
