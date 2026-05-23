import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { OrganizationJsonLd } from "@/components/JsonLd";
import { BRAND } from "@/config/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${BRAND.name} — World-Class Care in Colombia`,
    template: `%s | ${BRAND.shortName}`,
  },
  description:
    "Vetted dental and health providers in Colombia, fully coordinated by a bilingual concierge. Save 60–80% vs. US prices — with one accountable guide from first call through recovery.",
  metadataBase: new URL("https://puente.health"),
  openGraph: {
    type: "website",
    siteName: BRAND.name,
    title: `${BRAND.name} — World-Class Care in Colombia`,
    description:
      "Vetted dental and health providers in Colombia, fully coordinated by a bilingual concierge.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND.name} — World-Class Care in Colombia`,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-white text-slate antialiased">
        <OrganizationJsonLd />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
