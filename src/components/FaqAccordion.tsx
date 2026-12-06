"use client";

import { useState } from "react";

const FAQ_ITEMS = [
  {
    q: "How long does delivery take within Lagos and across Nigeria?",
    a: "Orders inside Lagos dispatch within 1–2 business days (₦4,500 flat rate). Nationwide deliveries to Abuja, Port Harcourt, Ibadan, and other states arrive in 3–5 business days (₦7,500). Orders over ₦250,000 ship free.",
  },
  {
    q: "Can I request custom sleeve lengths or tailored measurements?",
    a: "Yes. Every garment is cut in small batches at our Lagos studio. On any product page, tap 'Request bespoke fit' to share your measurements before ordering.",
  },
  {
    q: "How do I care for hand-dyed Adire and hand-loomed Aso-Oke?",
    a: "Aso-Oke outerwear should be dry-cleaned and steamed lightly from the inside. Natural indigo Adire pieces should be washed cold separately with mild soap and line-dried in shade.",
  },
  {
    q: "What payment methods are accepted?",
    a: "We accept Visa, Mastercard, Verve debit cards, instant Bank Transfer, and USSD securely through Paystack.",
  },
  {
    q: "What is your exchange and return window?",
    a: "Unworn standard-size items with tags intact can be exchanged within 7 days of delivery in Lagos or 10 days nationwide. Custom-tailored pieces include one complimentary studio adjustment.",
  },
];

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="mx-auto max-w-5xl px-4 pb-20 pt-6 sm:px-8">
      <div className="text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
          Client Care
        </p>
        <h2 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
          Delivery, Sizing &amp; Craft Questions
        </h2>
      </div>

      <div className="mt-10 space-y-3">
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={item.q} className="glass-panel rounded-2xl transition">
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left cursor-pointer"
              >
                <span className="font-display text-xl font-semibold text-ink">
                  {item.q}
                </span>
                <span className="glass-pill inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-ink">
                  {isOpen ? "−" : "+"}
                </span>
              </button>
              {isOpen && (
                <div className="border-t border-linen/70 px-6 pb-5 pt-3 text-sm leading-relaxed text-body">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
