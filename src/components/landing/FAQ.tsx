'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    question: 'How do I share the invitation with my guests?',
    answer:
      "You'll receive a unique link for your invitation. Share it directly via WhatsApp, SMS, Email, Instagram, or any messaging app. Guests simply tap the link to view your beautiful invitation — no app download needed!",
  },
  {
    question: "Can I edit the invitation after it's shared?",
    answer:
      'Absolutely! You can update text, venue details, timings, or any information anytime. Changes reflect instantly for all guests. This is one of the biggest advantages over paper invitations.',
  },
  {
    question: 'How quickly will my invitation be ready?',
    answer:
      'Starter & Premium plans are ready within 24-48 hours. Royal (custom design) plans take 5-7 business days depending on complexity. Need it faster? Ask about our express delivery option!',
  },
  {
    question: 'Can I add multiple events in one invitation?',
    answer:
      'Yes! Premium and Royal plans support multiple events (Mehendi, Sangeet, Haldi, Wedding, Reception) within a single invitation. Each event has its own section with separate RSVP tracking.',
  },
  {
    question: 'Is there a limit on the number of guests?',
    answer:
      "Starter plan supports up to 100 RSVPs. Premium and Royal plans have unlimited guest support. The invitation link itself can be viewed by anyone — there's no view limit!",
  },
  {
    question: 'What payment methods do you accept?',
    answer:
      "We accept UPI (GPay, PhonePe, Paytm), credit/debit cards, net banking, and wallets. It's a one-time payment — no subscriptions, no hidden charges.",
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="relative bg-white px-5 py-20 lg:py-28 overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-[var(--color-gold)]/[0.03] blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-3xl">
        <div className="mb-14 text-center">
          <span className="section-badge mb-4">Got Questions?</span>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-[var(--color-text)] sm:text-4xl">
            Frequently Asked{' '}
            <span className="font-[family-name:var(--font-script)] text-[1.1em] text-[var(--color-primary)]">Questions</span>
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i
            return (
              <div
                key={faq.question}
                className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? 'border-[var(--color-primary)]/15 bg-[var(--color-cream)]/60 shadow-sm'
                    : 'border-black/[0.04] bg-white hover:border-black/[0.08]'
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="flex w-full cursor-pointer items-center justify-between px-6 py-5 text-left"
                >
                  <span className="pr-4 text-[15px] font-semibold text-[var(--color-text)]">
                    {faq.question}
                  </span>
                  <div
                    className={`flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                      isOpen
                        ? 'bg-[var(--color-primary)] text-white rotate-180'
                        : 'bg-gray-100 text-[var(--color-text-muted)]'
                    }`}
                  >
                    <ChevronDown size={14} />
                  </div>
                </button>
                <div
                  className={`grid transition-all duration-300 ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 text-sm leading-relaxed text-[var(--color-text-light)]">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
