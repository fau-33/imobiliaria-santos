import Image from "next/image";
import { siteConfig } from "@/data/site-config";

const FOOTER_LINKS = [
  { label: "Sobre", href: "#about" },
  { label: "Serviços", href: "#services" },
  { label: "Corretores", href: "#brokers" },
  { label: "Contato", href: "#contact" },
] as const;

const SOCIAL_ITEMS = [
  { label: "Instagram", href: siteConfig.socialLinks.instagram },
  { label: "Facebook", href: siteConfig.socialLinks.facebook },
  { label: "LinkedIn", href: siteConfig.socialLinks.linkedin },
] as const;

/**
 * Institutional footer with brand identity, section anchors, social links,
 * CRECI info, back-to-top anchor, copyright notice, and demo disclaimer.
 */
export function Footer() {
  return (
    <footer className="bg-surface border-t border-brand-border text-brand-ink">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <a
              href="#top"
              aria-label={`${siteConfig.name} — voltar ao início`}
              className="inline-block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-blue rounded-md"
            >
              <Image
                src="/images/logo.png"
                alt={`Logo ${siteConfig.name}`}
                width={1536}
                height={1024}
                sizes="128px"
                className="h-14 w-auto object-contain"
              />
            </a>

            <p className="max-w-sm text-sm text-brand-muted leading-relaxed">
              {siteConfig.tagline}. Atendimento consultivo para compra, aluguel,
              financiamento e parcerias imobiliárias em Salvador - BA.
            </p>

            <div className="space-y-1 text-xs text-brand-muted">
              <p className="font-semibold text-brand-ink">{siteConfig.creci}</p>
              <p>{siteConfig.businessHours}</p>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h2 className="text-sm font-semibold text-brand-charcoal">
              Navegação
            </h2>

            <ul className="space-y-2.5 text-sm">
              {FOOTER_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-brand-muted hover:text-brand-blue transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue rounded-sm"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 flex flex-col justify-between gap-6 md:items-end">
            <div className="space-y-3 md:text-right">
              <h2 className="text-sm font-semibold text-brand-charcoal">
                Redes sociais
              </h2>

              <ul className="flex flex-wrap gap-3 md:justify-end">
                {SOCIAL_ITEMS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center rounded-lg border border-brand-border bg-surface-subtle px-3.5 py-2 text-xs font-medium text-brand-ink hover:border-brand-blue hover:text-brand-blue transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href="#top"
              className="inline-flex items-center gap-1.5 self-start md:self-end text-sm font-medium text-brand-blue hover:text-brand-blue-dark transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue rounded-sm"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="h-4 w-4 shrink-0"
              >
                <path
                  fillRule="evenodd"
                  d="M9.47 6.47a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 1 1-1.06 1.06L10 8.06l-3.72 3.72a.75.75 0 0 1-1.06-1.06l4.25-4.25Z"
                  clipRule="evenodd"
                />
              </svg>
              <span>Voltar ao topo</span>
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-brand-border bg-surface-subtle">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-6 space-y-3">
          <div className="flex flex-col gap-2 text-xs sm:flex-row sm:items-center sm:justify-between text-brand-muted">
            <p>© 2026 {siteConfig.name}. Todos os direitos reservados.</p>
            <p className="font-medium text-brand-ink">
              Desenvolvido por Flávio Félix
            </p>
          </div>

          <p className="inline-flex items-center rounded-md border border-brand-border bg-surface px-3 py-1.5 text-[11px] leading-relaxed text-brand-muted">
            {siteConfig.demoNotice}
          </p>
        </div>
      </div>
    </footer>
  );
}
