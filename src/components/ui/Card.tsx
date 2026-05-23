import { type ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  highlight?: boolean;
  as?: "div" | "article" | "li";
}

export function Card({ children, className = "", highlight = false, as: Tag = "div" }: CardProps) {
  return (
    <Tag
      className={[
        "rounded-2xl p-6 transition-shadow duration-200",
        highlight
          ? "bg-white border-2 border-accent shadow-lg shadow-accent/10"
          : "bg-white border border-border shadow-sm hover:shadow-md",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </Tag>
  );
}
