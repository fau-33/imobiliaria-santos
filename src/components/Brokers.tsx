import Image from "next/image";
import { siteConfig } from "@/data/site-config";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

/**
 * Section highlighting the brokerage team with a direct WhatsApp CTA.
 */
export function Brokers() {
  const brokerContactUrl = buildWhatsAppUrl(
    `55${siteConfig.mainPhone}`,
    "Olá! Gostaria de falar com um corretor da Imobiliária Santos em Salvador."
  );

  return (
    <section
      id="brokers"
      aria-labelledby="brokers-heading"
      className="scroll-mt-24 bg-surface py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-brand-border shadow-sm">
              <Image
                src="/images/corretores.png"
                alt={`Corretora da ${siteConfig.name} apresentando imóvel a clientes`}
                width={1672}
                height={941}
                sizes="(max-width: 1024px) 100vw, 560px"
                className="block w-full h-auto object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <h2
              id="brokers-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-brand-charcoal"
            >
              Corretores
            </h2>

            <p className="text-base sm:text-lg text-brand-muted leading-relaxed">
              A{" "}
              <span className="font-semibold text-brand-blue">
                {siteConfig.name}
              </span>{" "}
              conta com uma equipe de{" "}
              <span className="font-semibold text-brand-blue">
                profissionais qualificados e credenciados
              </span>{" "}
              ({siteConfig.creci}), com profundo conhecimento dos principais
              bairros de Salvador.
            </p>

            <p className="text-base sm:text-lg text-brand-muted leading-relaxed">
              Do primeiro atendimento até a assinatura final, nossos corretores
              oferecem orientação clara para que você feche o melhor negócio com
              segurança.
            </p>

            <div className="pt-2">
              <a
                href={brokerContactUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg bg-brand-blue px-7 py-3.5 text-base font-semibold text-white shadow-xs hover:bg-brand-blue-dark transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
              >
                Fale com um corretor
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
