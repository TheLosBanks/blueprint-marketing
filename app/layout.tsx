import type { Metadata } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { brand } from "@/lib/brand";
import { Analytics } from "@vercel/analytics/next";

// Editorial serif headlines + clean body + technical mono labels (blueprint feel).
const display = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["opsz"],
});

const body = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(`https://${brand.domain}`),
  title: `${brand.name} · ${brand.tagline}`,
  description:
    "Blueprint Marketing helps small businesses align brand strategy, content, and social media into one clear plan to grow.",
  openGraph: {
    title: `${brand.name} · ${brand.tagline}`,
    description:
      "Blueprint Marketing aligns your goals, brand, and marketing into one clear path to growth.",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: brand.name,
  description: "Marketing strategy and Blueprint Marketing for small businesses.",
  email: brand.email,
  founder: { "@type": "Person", name: brand.founder },
  areaServed: "US",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
