"use client";

import { useState, useMemo } from "react";
import { PROCEDURES, TIERS } from "@/config/site";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";

type TierId = "connect" | "concierge" | "white-glove";

const TIER_COSTS: Record<TierId, { low: number; high: number; label: string }> = {
  connect: { low: 300, high: 500, label: "Connect ($300–$500)" },
  concierge: { low: 1200, high: 2000, label: "Concierge ($1,200–$2,000)" },
  "white-glove": { low: 3000, high: 5000, label: "White-Glove ($3,000–$5,000+)" },
};

const LOGISTICS = {
  flights: { low: 400, high: 800, label: "Flights (round trip)" },
  accommodation: { low: 500, high: 1500, label: "Accommodation (per week)" },
};

function formatUSD(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

export function SavingsCalculator() {
  const [procedureId, setProcedureId] = useState<string>(PROCEDURES[0].id);
  const [usQuote, setUsQuote] = useState<string>("");
  const [tierId, setTierId] = useState<TierId>("concierge");
  const [weeks, setWeeks] = useState<number>(2);

  const procedure = PROCEDURES.find((p) => p.id === procedureId)!;
  const tierCost = TIER_COSTS[tierId];

  const logisticsLow = LOGISTICS.flights.low + LOGISTICS.accommodation.low * weeks;
  const logisticsHigh = LOGISTICS.flights.high + LOGISTICS.accommodation.high * weeks;

  const isOther = procedureId === "other";
  const hasQuote = usQuote !== "" && !isNaN(Number(usQuote)) && Number(usQuote) > 0;

  const results = useMemo(() => {
    if (isOther && !hasQuote) return null;

    const usMid = hasQuote
      ? Number(usQuote)
      : (procedure.usLow + procedure.usHigh) / 2;
    const coLow = isOther ? usMid * 0.25 : procedure.coLow;
    const coHigh = isOther ? usMid * 0.35 : procedure.coHigh;

    const allInLow = coLow + tierCost.low + logisticsLow;
    const allInHigh = coHigh + tierCost.high + logisticsHigh;

    const usLow = isOther ? Number(usQuote) : procedure.usLow;
    const usHigh = isOther ? Number(usQuote) : procedure.usHigh;
    const usForSavings = hasQuote ? Number(usQuote) : (usLow + usHigh) / 2;

    const savingsLow = usForSavings - allInHigh;
    const savingsHigh = usForSavings - allInLow;
    const savingsPct = Math.round(((usForSavings - (allInLow + allInHigh) / 2) / usForSavings) * 100);

    return {
      coLow,
      coHigh,
      tierLow: tierCost.low,
      tierHigh: tierCost.high,
      logisticsLow,
      logisticsHigh,
      allInLow,
      allInHigh,
      savingsLow: Math.max(0, savingsLow),
      savingsHigh: Math.max(0, savingsHigh),
      savingsPct: Math.max(0, savingsPct),
      usRef: hasQuote ? Number(usQuote) : (usLow + usHigh) / 2,
    };
  }, [procedureId, usQuote, tierId, weeks, procedure, isOther, hasQuote, tierCost, logisticsLow, logisticsHigh]);

  return (
    <>
      {/* Hero */}
      <section className="bg-primary text-white py-20 lg:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionLabel>Savings Calculator</SectionLabel>
          <h1 className="text-4xl sm:text-5xl font-bold mt-4 mb-5 leading-tight">
            See your real numbers.
          </h1>
          <p className="text-white/75 text-lg leading-relaxed">
            Select your procedure, choose a tier, and see an estimated all-in
            cost including Colombia clinical fees, Puente&apos;s service fee, and
            typical logistics. All figures are estimates — book a free consult for
            an exact quote.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-bg-soft">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* Inputs */}
            <div className="bg-white rounded-2xl border border-border shadow-sm p-8 space-y-6">
              <h2 className="text-xl font-bold text-primary">Your situation</h2>

              {/* Procedure */}
              <div>
                <label className="block text-sm font-semibold text-slate mb-2" htmlFor="procedure">
                  Procedure
                </label>
                <select
                  id="procedure"
                  className="w-full border border-border rounded-xl px-4 py-3 text-sm text-slate bg-white focus:outline-none focus:ring-2 focus:ring-accent"
                  value={procedureId}
                  onChange={(e) => setProcedureId(e.target.value)}
                >
                  {PROCEDURES.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* US quote */}
              <div>
                <label className="block text-sm font-semibold text-slate mb-1" htmlFor="us-quote">
                  Your US quote (optional)
                  <span className="font-normal text-muted ml-1">— enter for a personalised estimate</span>
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted text-sm">$</span>
                  <input
                    id="us-quote"
                    type="number"
                    min="0"
                    placeholder={isOther ? "Required for 'Other'" : "e.g. 45000"}
                    className="w-full border border-border rounded-xl pl-8 pr-4 py-3 text-sm text-slate bg-white focus:outline-none focus:ring-2 focus:ring-accent"
                    value={usQuote}
                    onChange={(e) => setUsQuote(e.target.value)}
                  />
                </div>
              </div>

              {/* Tier */}
              <div>
                <p className="block text-sm font-semibold text-slate mb-2">Puente tier</p>
                <div className="space-y-2">
                  {(Object.entries(TIER_COSTS) as [TierId, typeof TIER_COSTS[TierId]][]).map(([id, t]) => {
                    const tierInfo = TIERS.find((tt) => tt.id === id);
                    return (
                      <label
                        key={id}
                        className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${
                          tierId === id
                            ? "border-accent bg-accent/5"
                            : "border-border hover:border-accent/40"
                        }`}
                      >
                        <input
                          type="radio"
                          name="tier"
                          value={id}
                          checked={tierId === id}
                          onChange={() => setTierId(id)}
                          className="mt-0.5 accent-accent"
                        />
                        <div>
                          <p className="text-sm font-semibold text-primary">
                            {tierInfo?.name}{" "}
                            {tierInfo?.popular && (
                              <span className="text-xs font-normal text-accent ml-1">★ Most popular</span>
                            )}
                          </p>
                          <p className="text-xs text-muted">{t.label}</p>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Trip length */}
              <div>
                <label className="block text-sm font-semibold text-slate mb-2" htmlFor="weeks">
                  Trip length (weeks):{" "}
                  <span className="font-bold text-accent">{weeks}</span>
                </label>
                <input
                  id="weeks"
                  type="range"
                  min={1}
                  max={4}
                  step={1}
                  value={weeks}
                  onChange={(e) => setWeeks(Number(e.target.value))}
                  className="w-full accent-accent"
                />
                <div className="flex justify-between text-xs text-muted mt-1">
                  <span>1 week</span>
                  <span>4 weeks</span>
                </div>
              </div>
            </div>

            {/* Results */}
            <div className="space-y-4">
              {results ? (
                <>
                  {/* Savings hero */}
                  <div className="bg-primary rounded-2xl p-8 text-white text-center shadow-xl shadow-primary/20">
                    <p className="text-white/60 text-sm uppercase tracking-wide mb-2">
                      Estimated savings
                    </p>
                    <p className="text-5xl font-bold text-gold mb-1">
                      {formatUSD(results.savingsLow)}–{formatUSD(results.savingsHigh)}
                    </p>
                    {results.savingsPct > 0 && (
                      <p className="text-white/70 text-base">
                        That&apos;s roughly <strong className="text-gold">{results.savingsPct}%</strong> less than staying home
                      </p>
                    )}
                    <p className="text-white/40 text-xs mt-3">
                      Illustrative estimate; varies by case.
                    </p>
                  </div>

                  {/* Breakdown */}
                  <div className="bg-white rounded-2xl border border-border shadow-sm p-6">
                    <h3 className="font-bold text-primary mb-4 text-sm uppercase tracking-wide">
                      All-in cost breakdown
                    </h3>
                    <div className="space-y-3">
                      {[
                        {
                          label: "Colombia clinical fee (estimate)",
                          low: results.coLow,
                          high: results.coHigh,
                          color: "text-slate",
                        },
                        {
                          label: `Puente ${TIERS.find((t) => t.id === tierId)?.name} fee`,
                          low: results.tierLow,
                          high: results.tierHigh,
                          color: "text-accent",
                        },
                        {
                          label: `Flights + accommodation (${weeks}wk, estimate)`,
                          low: results.logisticsLow,
                          high: results.logisticsHigh,
                          color: "text-slate",
                        },
                      ].map((row) => (
                        <div key={row.label} className="flex justify-between items-baseline gap-4 py-2 border-b border-border last:border-0">
                          <span className="text-sm text-muted leading-snug">{row.label}</span>
                          <span className={`text-sm font-semibold flex-shrink-0 ${row.color}`}>
                            {formatUSD(row.low)}–{formatUSD(row.high)}
                          </span>
                        </div>
                      ))}
                      <div className="flex justify-between items-baseline gap-4 pt-2 font-bold">
                        <span className="text-sm text-primary">Total all-in</span>
                        <span className="text-base text-primary">
                          {formatUSD(results.allInLow)}–{formatUSD(results.allInHigh)}
                        </span>
                      </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-border">
                      <div className="flex justify-between items-baseline">
                        <span className="text-sm text-muted">vs. staying home</span>
                        <span className="text-sm line-through text-slate/50 decoration-coral">
                          {formatUSD(results.usRef)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gold-light rounded-xl border border-gold/30 px-5 py-4 text-xs text-muted leading-relaxed">
                    All figures are illustrative estimates based on typical market ranges and may vary
                    significantly by case, provider, and timing. Book a free consult for a personalised quote.
                  </div>

                  <Button href="/contact" size="lg" fullWidth>
                    Book a free consult for my exact quote
                  </Button>
                </>
              ) : (
                <div className="bg-white rounded-2xl border border-border shadow-sm p-8 text-center text-muted">
                  <div className="w-16 h-16 rounded-full bg-bg-soft flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-muted/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p className="text-sm">
                    Select a procedure above and enter your US quote to see your personalised savings estimate.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
