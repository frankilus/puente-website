import type { Metadata } from "next";
import { HOW_IT_WORKS } from "@/config/site";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ConsultCTA } from "@/components/ui/ConsultCTA";

export const metadata: Metadata = {
  title: "How It Works",
  description:
    "A detailed, step-by-step walkthrough of how Puente coordinates your care in Colombia — from first consult through recovery back home.",
};

const FEARS = [
  {
    question: "Is the clinic actually legitimate?",
    answer:
      "Before recommending any provider, we verify their license with Colombia's health authority (Secretaría de Salud), check for malpractice history, and review case portfolios. We only work with clinics that serve an international patient base and maintain international hygiene and safety standards. You get the clinic's credentials before you book anything.",
  },
  {
    question: "What if I don't speak Spanish?",
    answer:
      "Your Puente coordinator is bilingual (Spanish and English) and attends every appointment with you — physically on Concierge and White-Glove tiers, and via video on Connect. Every document, quote, and consent form is explained to you in English. You will never be alone in a language you don't understand.",
  },
  {
    question: "What if something goes wrong after I'm home?",
    answer:
      "We maintain a US aftercare partner network — licensed US dental and medical professionals who are familiar with work done abroad and can provide follow-up care or refer you appropriately. White-Glove includes formal aftercare coordination. Connect and Concierge clients can access the network at any time. Most of our partner clinics also offer direct video follow-up for international patients.",
  },
  {
    question: "How does payment work — does Puente hold my money?",
    answer:
      "Never. You pay the clinic directly for all medical and dental services. Puente charges only its own coordination fee, which covers everything we do on your behalf. This is a deliberate policy to protect you and keep us accountable. There is no incentive for us to steer you to a higher-cost option.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-primary text-white py-20 lg:py-28">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionLabel variant="accent">How it works</SectionLabel>
          <h1 className="text-4xl sm:text-5xl font-bold mt-4 mb-5 leading-tight">
            From first question to recovered — every step handled.
          </h1>
          <p className="text-white/75 text-lg leading-relaxed">
            We designed this process to answer every scary question before it
            comes up, and to put one accountable bilingual human in charge of
            your experience.
          </p>
        </div>
      </section>

      {/* Detailed steps */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {HOW_IT_WORKS.map((step, i) => (
              <div key={step.step} className="flex gap-8 items-start">
                {/* Step number with connector */}
                <div className="flex flex-col items-center flex-shrink-0">
                  <div className="w-14 h-14 rounded-full bg-accent text-white flex items-center justify-center text-xl font-bold shadow-md shadow-accent/20">
                    {i + 1}
                  </div>
                  {i < HOW_IT_WORKS.length - 1 && (
                    <div className="w-px flex-1 bg-border mt-2 mb-0 min-h-12" />
                  )}
                </div>

                <div className="pb-8">
                  <p className="text-accent text-xs font-bold uppercase tracking-widest mb-1">
                    Step {i + 1}
                  </p>
                  <h2 className="text-2xl font-bold text-primary mb-3">
                    {step.title}
                  </h2>
                  <p className="text-muted leading-relaxed text-base mb-4">
                    {step.description}
                  </p>

                  {/* Step-specific detail */}
                  {i === 0 && (
                    <div className="bg-bg-soft rounded-xl p-5 text-sm text-muted space-y-2">
                      <p className="font-semibold text-primary">What happens in the free consult:</p>
                      <ul className="space-y-1.5 list-disc list-inside">
                        <li>You describe your situation — what procedure, any US quotes you have, your timeline</li>
                        <li>We walk you through realistic provider options and savings ranges</li>
                        <li>We answer every question you have — no pressure, no sales pitch</li>
                        <li>If you want to proceed, we move to vetting and matching</li>
                      </ul>
                    </div>
                  )}
                  {i === 1 && (
                    <div className="bg-bg-soft rounded-xl p-5 text-sm text-muted space-y-2">
                      <p className="font-semibold text-primary">Our vetting protocol covers:</p>
                      <ul className="space-y-1.5 list-disc list-inside">
                        <li>Professional license verification with Colombian health authority</li>
                        <li>Malpractice history review</li>
                        <li>Case portfolio review (before/afters for your specific procedure)</li>
                        <li>Facility inspection and infection-control standards</li>
                        <li>Patient references from prior international clients</li>
                      </ul>
                    </div>
                  )}
                  {i === 2 && (
                    <div className="bg-bg-soft rounded-xl p-5 text-sm text-muted space-y-2">
                      <p className="font-semibold text-primary">What&apos;s coordinated (Concierge and above):</p>
                      <ul className="space-y-1.5 list-disc list-inside">
                        <li>Airport pickup and drop-off</li>
                        <li>Vetted, recovery-suitable accommodation</li>
                        <li>Private transport to all clinical appointments</li>
                        <li>On-the-ground bilingual coordinator reachable by WhatsApp</li>
                        <li>Day-by-day itinerary so you never have to think &quot;what&apos;s next&quot;</li>
                        <li>Interpreter at every appointment</li>
                      </ul>
                    </div>
                  )}
                  {i === 3 && (
                    <div className="bg-bg-soft rounded-xl p-5 text-sm text-muted space-y-2">
                      <p className="font-semibold text-primary">Aftercare when you&apos;re home:</p>
                      <ul className="space-y-1.5 list-disc list-inside">
                        <li>US aftercare partner network on standby</li>
                        <li>Direct video follow-up with your Colombian provider (most clinics offer this)</li>
                        <li>White-Glove: formal US aftercare coordination included</li>
                        <li>Connect & Concierge: partner network access available on request</li>
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline visual */}
      <section className="py-16 bg-bg-soft">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-primary text-center mb-10">
            Typical timeline for a dental trip
          </h2>
          <div className="overflow-x-auto">
            <div className="min-w-[640px]">
              <div className="relative">
                {/* Track */}
                <div className="absolute top-5 left-0 right-0 h-0.5 bg-border" />

                <div className="grid grid-cols-6 gap-2 relative">
                  {[
                    { week: "Week 1", label: "Free consult & vetting", color: "bg-accent" },
                    { week: "Week 2", label: "Confirm provider & book flights", color: "bg-accent" },
                    { week: "Week 3", label: "Pre-trip video with clinic", color: "bg-accent" },
                    { week: "Week 4–5", label: "Trip & treatment in Colombia", color: "bg-coral" },
                    { week: "Week 6", label: "Recovery & fly home", color: "bg-coral" },
                    { week: "Ongoing", label: "US aftercare as needed", color: "bg-primary" },
                  ].map((item) => (
                    <div key={item.week} className="text-center">
                      <div className={`w-10 h-10 rounded-full ${item.color} mx-auto relative z-10 flex items-center justify-center`}>
                        <div className="w-3 h-3 rounded-full bg-white" />
                      </div>
                      <p className="text-xs font-bold text-primary mt-2">{item.week}</p>
                      <p className="text-xs text-muted mt-1 leading-snug">{item.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <p className="text-center text-xs text-muted mt-6">
            Timeline is illustrative; varies by procedure and provider availability.
          </p>
        </div>
      </section>

      {/* Fears addressed */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <SectionLabel>Straight answers</SectionLabel>
            <h2 className="text-3xl font-bold text-primary mt-4 mb-3">
              The questions we know you have.
            </h2>
            <p className="text-muted">
              We built Puente specifically to answer these. Here&apos;s the unvarnished truth.
            </p>
          </div>

          <div className="space-y-6">
            {FEARS.map((item) => (
              <div key={item.question} className="bg-bg-soft rounded-2xl p-6 border border-border">
                <h3 className="font-bold text-primary mb-3">{item.question}</h3>
                <p className="text-muted text-sm leading-relaxed">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <ConsultCTA
          heading="Ready to take the first step?"
          subtext="The free consult is exactly that — free. No commitment, no pressure. Just answers."
        />
      </div>
    </>
  );
}
