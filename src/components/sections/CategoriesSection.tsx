import { type ReactElement } from "react";
import { CATEGORIES } from "@/config/site";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";

const CATEGORY_ICONS: Record<string, ReactElement> = {
  tooth: (
    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
    </svg>
  ),
  leaf: (
    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
    </svg>
  ),
  heart: (
    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
    </svg>
  ),
  home: (
    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 21v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21m0 0h4.5V3.545M12.75 21h7.5V10.75M2.25 21h1.5m18 0h-18M2.25 9l4.5-1.636M18.75 3l-1.5.545m0 6.205l3 1m1.5.5l-1.5-.5M6.75 7.364V3h-3v18m3-13.636l10.5-3.819" />
    </svg>
  ),
  box: (
    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
    </svg>
  ),
};

export function CategoriesSection() {
  return (
    <section className="py-20 lg:py-28 bg-bg-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <SectionLabel>Services</SectionLabel>
          <h2 className="text-3xl sm:text-4xl font-bold text-primary mt-4 mb-4">
            Starting with dental. Expanding to your full wellbeing.
          </h2>
          <p className="text-muted text-lg max-w-xl mx-auto">
            Dental is live now — with the deepest savings and the clearest outcomes.
            More categories are launching soon.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              className={[
                "relative rounded-2xl p-6 border transition-all duration-200",
                cat.status === "available"
                  ? "bg-white border-accent/30 shadow-md hover:shadow-lg"
                  : "bg-white/60 border-border opacity-75",
              ].join(" ")}
            >
              {cat.status === "coming-soon" && (
                <span className="absolute top-3 right-3 text-xs font-medium text-muted bg-border/60 px-2 py-0.5 rounded-full">
                  Soon
                </span>
              )}

              <div
                className={`inline-flex items-center justify-center w-12 h-12 rounded-xl mb-4 ${
                  cat.status === "available"
                    ? "bg-accent/10 text-accent"
                    : "bg-bg-soft text-muted"
                }`}
              >
                {CATEGORY_ICONS[cat.icon]}
              </div>

              <h3 className={`font-bold text-base mb-1 ${cat.status === "available" ? "text-primary" : "text-muted"}`}>
                {cat.name}
              </h3>
              <p className={`text-sm leading-snug ${cat.status === "available" ? "text-muted" : "text-muted/60"}`}>
                {cat.headline}
              </p>

              {cat.status === "available" && (
                <div className="mt-4">
                  <Button href="/services#dental" variant="ghost" size="sm" className="px-0 text-accent">
                    Learn more →
                  </Button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
