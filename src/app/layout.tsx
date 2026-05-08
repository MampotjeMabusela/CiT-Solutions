import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageTransition } from "@/components/layout/PageTransition";
import { SiteLoader } from "@/components/layout/SiteLoader";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { siteConfig } from "@/lib/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "CiT Solutions | CCTV Installation & Monitoring",
    template: "%s | CiT Solutions",
  },
  description: siteConfig.description,
  keywords: [
    "CCTV installation",
    "security monitoring",
    "South Africa security systems",
    "remote surveillance",
    "CiT SOLUTIONS",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full bg-bg-primary text-text-primary">
        <SiteLoader />
        <Header />
        <PageTransition>
          <main>{children}</main>
        </PageTransition>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
