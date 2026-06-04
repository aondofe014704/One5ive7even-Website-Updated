import type { Metadata, Viewport } from 'next';
import { Fraunces, Outfit } from 'next/font/google';
import './globals.css';

/* ─── Fonts ──────────────────────────────────────────────── */
const fraunces = Fraunces({
  subsets: ['latin'],
  axes: ['opsz'],
  variable: '--font-fraunces',
  display: 'swap',
});

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
});

/* ─── Viewport (themeColor belongs here in Next.js 13+) ───── */
export const viewport: Viewport = {
  themeColor: '#0a1f33',
};

/* ─── SEO Metadata ───────────────────────────────────────── */
export const metadata: Metadata = {
  title: 'One5ive7even — Global Trade Partner | Nigeria Agro-Produce Export & Merchandise Import',
  description:
    'One5ive7even is a global trading company focused on agro-produce export from Nigeria, merchandise sourcing, electronics sourcing, and international trade facilitation across trusted import and export channels.',
  keywords: [
    'agro-produce export from Nigeria',
    'Nigerian agricultural products export',
    'import and export business',
    'electronics import business',
    'global trading company',
    'Nigeria export company',
    'international trade partner',
    'merchandise sourcing and supply',
  ],
  openGraph: {
    title: 'One5ive7even — Global Trade Partner',
    description:
      'Agro-produce export from Nigeria, merchandise sourcing, electronics supply, and international trade facilitation.',
    type: 'website',
  },
};

/* ─── JSON-LD structured data ────────────────────────────── */
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'One5ive7even',
  description:
    'Global trading company focused on Nigerian agro-produce export, merchandise sourcing, electronics sourcing, and international trade facilitation.',
  areaServed: ['Nigeria', 'United States', 'Global'],
  knowsAbout: [
    'agro-produce export from Nigeria',
    'Nigerian agricultural products export',
    'import and export business',
    'electronics import business',
    'merchandise sourcing and supply',
    'international trade facilitation',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${fraunces.variable} ${outfit.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
