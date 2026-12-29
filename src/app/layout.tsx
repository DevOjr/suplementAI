import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { BottomNav } from "@/components/bottom-nav";

import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://suplementai-five.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "SuplementAI — compare o custo por dose",
    template: "%s | SuplementAI",
  },
  description:
    "Comparador de suplementos por custo por dose. Descubra o menor preço real por dose de creatina, whey protein, pré-treino e ômega 3 na Shopee, Mercado Livre e Amazon.",
  applicationName: "SuplementAI",
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#F8FAFC",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head><link rel="preconnect" href="https://fonts.googleapis.com" /><link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" /></head>
      <body className="min-h-screen font-['Plus_Jakarta_Sans',system-ui,sans-serif] bg-gradient-to-b from-[#EAF4FF] via-[#F4F9FF] to-[#E3F0FF] antialiased">
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <BottomNav />
        </div>
      </body>
    </html>
  );
}
