import { siteConfig } from "@/data/site-config";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

/**
 * Hero section introducing Imobiliária Santos with primary services anchor
 * and WhatsApp CTA for property owners.
 */
export function Hero() {
  const advertisePropertyUrl = buildWhatsAppUrl(
    `55${siteConfig.mainPhone}`,
    "Olá! Gostaria de anunciar meu imóvel com a Imobiliária Santos em Salvador."
  );

  return (
    <section
      aria-labelledby="hero-heading"
      className="bg-surface pt-12 pb-10 sm:pt-16 sm:pb-12 lg:pt-20 lg:pb-14"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <h1
          id="hero-heading"
          className="text-3xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight text-brand-charcoal leading-[1.12]"
        >
          Encontre o imóvel dos seus sonhos
        </h1>

        <p className="mt-4 text-lg sm:text-xl lg:text-2xl font-semibold text-brand-blue leading-snug">
          {siteConfig.tagline}
        </p>

        <p className="mt-4 mx-auto max-w-2xl text-base sm:text-lg text-brand-muted leading-relaxed">
          Assessoria completa em Salvador para compra, locação e financiamento,
          com transparência em cada etapa da negociação.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 sm:gap-4">
          <a
            href="#services"
            className="inline-flex items-center justify-center rounded-lg bg-brand-blue px-7 py-3.5 text-base font-semibold text-white shadow-xs hover:bg-brand-blue-dark transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
          >
            Conhecer os serviços
          </a>

          <a
            href={advertisePropertyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-lg border-2 border-brand-blue bg-surface px-7 py-3.5 text-base font-semibold text-brand-blue hover:bg-brand-blue-soft transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
          >
            Anunciar meu imóvel
          </a>
        </div>
      </div>
    </section>
  );
}
