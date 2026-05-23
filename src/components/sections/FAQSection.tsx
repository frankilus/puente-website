"use client";

import { useState } from "react";
import { FAQ } from "@/config/site";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-20 lg:py-28 bg-bg-soft">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <SectionLabel>FAQ</SectionLabel>
          <h2 className="text-3xl sm:text-4xl font-bold text-primary mt-4 mb-4">
            Questions we always get
          </h2>
          <p className="text-muted text-lg">
            Straight answers to the things that matter most.
          </p>
        </div>

        <div className="space-y-3">
          {FAQ.map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border border-border shadow-sm overflow-hidden"
            >
              <button
                type="button"
                aria-expanded={open === i}
                className="w-full flex items-start justify-between gap-4 px-6 py-5 text-left focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="font-semibold text-primary text-sm sm:text-base leading-snug">
                  {item.question}
                </span>
                <svg
                  className={`w-5 h-5 flex-shrink-0 text-muted transition-transform duration-200 mt-0.5 ${open === i ? "rotate-180" : ""}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  open === i ? "max-h-96" : "max-h-0"
                }`}
              >
                <p className="px-6 pb-5 text-sm text-muted leading-relaxed">
                  {item.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
