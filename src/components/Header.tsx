"use client";

import { useState } from "react";
import Image from "next/image";
import { siteConfig } from "@/data/site-config";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const NAVIGATION_LINKS = [
  { label: "Sobre", href: "#about" },
  { label: "Serviços", href: "#services" },
  { label: "Corretores", href: "#brokers" },
  { label: "Fale conosco", href: "#contact" },
] as const;

/**
 * Primary navigation header with brand logo, anchor links, action button,
 * and responsive mobile menu drawer.
 */
export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const whatsappUrl = buildWhatsAppUrl(
    `55${siteConfig.mainPhone}`,
    "Olá! Gostaria de falar com a Imobiliária Santos sobre imóveis em Salvador."
  );

  const handleCloseMenu = () => setIsMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 bg-surface/95 backdrop-blur-sm border-b border-brand-border">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-6">
          <a
            href="#top"
            className="flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-blue rounded-md"
            aria-label={`${siteConfig.name} — voltar ao início`}
          >
            <Image
              src="/images/logo.png"
              alt={`Logo ${siteConfig.name}`}
              width={1536}
              height={1024}
              preload
              sizes="(max-width: 640px) 112px, 128px"
              className="h-14 sm:h-16 w-auto object-contain"
            />
          </a>

          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-8"
          >
            {NAVIGATION_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-brand-ink hover:text-brand-blue transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-blue rounded-sm"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-lg bg-brand-blue px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-blue-dark transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
            >
              Atendimento via WhatsApp
            </a>
          </div>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMobileMenuOpen ? "Fechar menu" : "Abrir menu"}
            className="inline-flex md:hidden items-center justify-center rounded-lg border border-brand-border p-2.5 text-brand-ink hover:bg-surface-subtle transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
          >
            {isMobileMenuOpen ? (
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
              >
                <path d="M4 6h16" />
                <path d="M4 12h16" />
                <path d="M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Navegação mobile"
          className="md:hidden border-t border-brand-border bg-surface px-4 pb-5 pt-3 shadow-sm"
        >
          <ul className="flex flex-col gap-1">
            {NAVIGATION_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={handleCloseMenu}
                  className="block rounded-lg px-3 py-2.5 text-base font-medium text-brand-ink hover:bg-brand-blue-soft hover:text-brand-blue transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-4 pt-4 border-t border-brand-border">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleCloseMenu}
              className="flex w-full items-center justify-center rounded-lg bg-brand-blue px-5 py-3 text-sm font-semibold text-white hover:bg-brand-blue-dark transition-colors"
            >
              Atendimento via WhatsApp
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
