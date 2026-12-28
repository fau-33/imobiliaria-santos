import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { siteConfig } from "@/data/site-config";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const SITE_URL = "https://imobiliaria-santos-ebon.vercel.app";
const SITE_TITLE = `${siteConfig.name} | Imóveis em Salvador - BA`;
const SITE_DESCRIPTION = `${siteConfig.tagline}. Venda, aluguel, financiamento e parcerias imobiliárias em Salvador - BA com atendimento consultivo.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    "Imobiliária Santos",
    "imóveis em Salvador",
    "venda de imóveis Salvador",
    "aluguel Salvador BA",
    "financiamento imobiliário Salvador",
    "corretores de imóveis Salvador",
  ],
  authors: [
    {
      name: "Flávio Leandro do Nascimento Félix",
      url: "https://portfolio-flavio-phi.vercel.app",
    },
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: siteConfig.name,
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/images/banner.png",
        width: 1896,
        height: 830,
        alt: `Residência moderna apresentada pela ${siteConfig.name} em Salvador - BA`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/images/banner.png"],
  },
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
