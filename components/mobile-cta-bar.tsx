'use client'

import { useState } from 'react'
import { ArrowUpRight, MessageSquareText, Phone } from 'lucide-react'
import { site } from '@/lib/site'
import { trackEvent } from '@/lib/analytics'
import { AssessmentQuiz } from '@/components/assessment-quiz'
import { BookingModal } from '@/components/booking-modal'

const cellClass =
  'flex h-16 items-center justify-center gap-1.5 text-sm font-medium transition-colors'

/**
 * Sticky mobile-only action bar: Call / Text / Check availability.
 * Hidden on md+ screens. The Check availability action runs the same
 * assessment-quiz -> booking-modal flow as the homepage hero.
 * A matching spacer in the root layout keeps page content from
 * sitting underneath the fixed bar.
 */
export function MobileCtaBar() {
  const [assessmentOpen, setAssessmentOpen] = useState(false)
  const [bookingOpen, setBookingOpen] = useState(false)
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({})

  return (
    <>
      <nav
        aria-label="Quick contact actions"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
      >
        <div className="grid grid-cols-3">
          <a
            href={site.phoneHref}
            onClick={() => trackEvent('phone_call_clicked', { source: 'mobile_cta_bar' })}
            className={`${cellClass} text-foreground hover:bg-secondary`}
          >
            <Phone className="size-5 text-primary" /> Call
          </a>
          <a
            href={site.smsHref}
            onClick={() => trackEvent('text_us_clicked', { source: 'mobile_cta_bar' })}
            className={`${cellClass} border-x border-border text-foreground hover:bg-secondary`}
          >
            <MessageSquareText className="size-5 text-primary" /> Text
          </a>
          <button
            onClick={() => setAssessmentOpen(true)}
            className={`${cellClass} bg-primary text-primary-foreground hover:bg-primary/90`}
          >
            <span className="text-center leading-tight">Check availability</span> <ArrowUpRight className="size-4 shrink-0" />
          </button>
        </div>
      </nav>

      <AssessmentQuiz
        open={assessmentOpen}
        onClose={() => setAssessmentOpen(false)}
        onComplete={(answers) => {
          setQuizAnswers(answers)
          setAssessmentOpen(false)
          setBookingOpen(true)
        }}
      />
      <BookingModal
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
        answers={quizAnswers}
        source="mobile_cta_bar"
      />
    </>
  )
}
