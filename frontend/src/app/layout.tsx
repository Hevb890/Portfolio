import type { Metadata, Viewport } from "next";
import { Space_Grotesk } from "next/font/google";
import { siteUrl } from "@/lib/site";
import type { ReactNode } from "react";
import "./globals.css";

const font = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(`${siteUrl}/`),
  title: "Hevindu Tilakasena | AI and Agentic Systems",
  description:
    "Explore the portfolio of Hevindu Tilakasena, an AI professional working on agentic systems, machine learning, and computational social science.",
  applicationName: "Hevindu Tilakasena Portfolio",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Hevindu Tilakasena | AI and Agentic Systems",
    description:
      "Explore the portfolio of Hevindu Tilakasena, an AI professional working on agentic systems, machine learning, and computational social science.",
    siteName: "Hevindu Tilakasena Portfolio",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "Hevindu Tilakasena | AI and Agentic Systems",
    description:
      "Explore the portfolio of Hevindu Tilakasena, an AI professional working on agentic systems, machine learning, and computational social science.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f4f7f4",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={font.variable}>
      <body>{children}</body>
    </html>
  );
}
