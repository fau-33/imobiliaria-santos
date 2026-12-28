import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { siteConfig } from "@/data/site-config";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: `${siteConfig.name} | Imóveis em Salvador - BA`,
  description: `${siteConfig.tagline}. Venda, aluguel, financiamento e parcerias imobiliárias em Salvador - BA.`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${plusJakartaSans.variable} scroll-smooth h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-surface text-brand-ink selection:bg-brand-blue-soft selection:text-brand-blue-dark">
        {children}
      </body>
    </html>
  );
}
