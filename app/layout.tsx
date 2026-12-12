import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://rivaaz.example";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Rivaaz — Your wedding, beautifully present",
  description: "A warm, personal WhatsApp concierge for every wedding guest. Less answering, more celebrating.",
  openGraph: {
    title: "Rivaaz — Be present at your own wedding",
    description: "Your personal wedding concierge, right inside WhatsApp.",
    url: "/",
    siteName: "Rivaaz",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Rivaaz wedding concierge" }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${display.variable} ${body.variable}`}>{children}</body></html>;
}
