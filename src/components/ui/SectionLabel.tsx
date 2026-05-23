import { type ReactNode } from "react";

interface SectionLabelProps {
  children: ReactNode;
  variant?: "accent" | "gold" | "coral";
}

export function SectionLabel({ children, variant = "accent" }: SectionLabelProps) {
  const colors = {
    accent: "bg-accent/10 text-accent",
    gold: "bg-gold-light text-primary",
    coral: "bg-coral/10 text-coral",
  };
  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase ${colors[variant]}`}
    >
      {children}
    </span>
  );
}
