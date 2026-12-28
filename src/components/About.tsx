import Image from "next/image";
import { siteConfig } from "@/data/site-config";

/**
 * Institutional section presenting Imobiliária Santos and its advisory approach.
 */
export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-24 bg-surface py-14 sm:py-20 lg:py-24 border-t border-brand-border"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-6 space-y-5">
            <h2
              id="about-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-brand-charcoal"
            >
              Sobre a {siteConfig.name}
            </h2>

            <p className="text-base sm:text-lg text-brand-muted leading-relaxed">
              Há mais de uma década no mercado de Salvador, a{" "}
              <span className="font-semibold text-brand-blue">
                {siteConfig.name}
              </span>{" "}
              conquista clientes oferecendo atendimento consultivo e soluções
              completas para quem busca comprar, alugar ou investir com
              tranquilidade.
            </p>

            <p className="text-base sm:text-lg text-brand-muted leading-relaxed">
              Nossa equipe atua com{" "}
              <span className="font-semibold text-brand-blue">
                transparência, segurança jurídica e acompanhamento personalizado
              </span>{" "}
              em todas as etapas — da escolha do bairro ideal até a assinatura
              do contrato e a entrega das chaves.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-brand-border shadow-sm">
              <Image
                src="/images/imovel-assinatura.png"
                alt={`Maquete de imóvel com chaves e contrato de assinatura da ${siteConfig.name}`}
                width={1536}
                height={1024}
                sizes="(max-width: 1024px) 100vw, 560px"
                className="block w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
