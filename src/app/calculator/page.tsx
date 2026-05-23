import type { Metadata } from "next";
import { SavingsCalculator } from "./SavingsCalculator";

export const metadata: Metadata = {
  title: "Savings Calculator",
  description:
    "See how much you could save on dental care in Colombia. Enter your procedure and US quote to get an estimated all-in cost and savings.",
};

export default function CalculatorPage() {
  return <SavingsCalculator />;
}
