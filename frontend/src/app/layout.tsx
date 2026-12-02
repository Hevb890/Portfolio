import type { Metadata, Viewport } from "next";
import { Space_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const font = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

// Change the description to reflect your portfolio content and skills. This will help with SEO and provide a better user experience.
export const metadata: Metadata = {
  title: "Hevindu Tilakasena",
  description:
    "Interactive portfolio of Hevindu Tilakasena: explore Agents and Computational Social Sciences, process and skills as a connected graph.",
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
