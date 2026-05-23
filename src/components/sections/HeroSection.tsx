"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { BRAND } from "@/config/site";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary to-[#163040] text-white">
      {/* Subtle background pattern */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Accent shape */}
      <div
        aria-hidden
        className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-accent/20 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute bottom-0 left-1/4 w-72 h-72 rounded-full bg-coral/10 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 lg:py-36">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-accent text-sm font-semibold tracking-wide uppercase mb-4"
          >
            {BRAND.name}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6"
          >
            World-class care in Colombia —{" "}
            <span className="text-gold">fully coordinated</span>, start to
            finish.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="text-white/80 text-lg sm:text-xl leading-relaxed mb-8"
          >
            Vetted providers. One bilingual guide who has your back from first
            call through recovery. Save 60–80% vs. US prices — without the
            stress of figuring it out alone.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="flex flex-col sm:flex-row gap-3 mb-10"
          >
            <Button href="/contact" variant="gold" size="lg">
              Book your free consult
            </Button>
            <Button
              href="/how-it-works"
              variant="outline"
              size="lg"
              className="border-white/40 text-white hover:bg-white/10 hover:text-white focus-visible:ring-white"
            >
              See how it works
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
          >
            {[
              "You pay the clinic directly",
              "Free, no-obligation consult",
              "Bilingual support throughout",
            ].map((item) => (
              <span
                key={item}
                className="flex items-center gap-1.5 text-sm text-white/60"
              >
                <svg
                  className="w-4 h-4 text-accent flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.5 12.75l6 6 9-13.5"
                  />
                </svg>
                {item}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Stats card — floats to the right on desktop */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="hidden lg:block absolute right-8 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-6 w-64"
          aria-label="Example savings"
        >
          <p className="text-white/60 text-xs font-medium uppercase tracking-wider mb-4">
            Example: Smile Makeover
          </p>
          <div className="space-y-3">
            <div>
              <p className="text-white/50 text-xs">US price</p>
              <p className="text-white/70 text-lg font-semibold line-through decoration-coral">
                ~$40,000
              </p>
            </div>
            <div>
              <p className="text-white/50 text-xs">All-in through Puente</p>
              <p className="text-gold text-2xl font-bold">~$11–12K</p>
            </div>
            <div className="border-t border-white/10 pt-3">
              <p className="text-white/50 text-xs">You keep</p>
              <p className="text-white font-bold text-xl">~$28,000</p>
            </div>
          </div>
          <p className="text-white/30 text-xs mt-4">
            Illustrative estimate; varies by case.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
