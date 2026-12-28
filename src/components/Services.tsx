import { siteConfig } from "@/data/site-config";

/**
 * Full-width institutional blue band presenting the services from siteConfig.
 */
export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-24 w-full bg-brand-blue text-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          <div className="lg:col-span-6 space-y-5">
            <h2
              id="services-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white"
            >
              Serviços
            </h2>

            <p className="text-base sm:text-lg text-sky-50/95 leading-relaxed">
              Contamos com diversos{" "}
              <span className="font-bold text-white underline decoration-sky-200/80 decoration-2 underline-offset-4">
                serviços imobiliários
              </span>{" "}
              e também prestamos suporte completo em cada etapa relacionada à
              negociação do seu imóvel em Salvador. Na{" "}
              <span className="font-bold text-white">{siteConfig.name}</span>,
              você conta com orientação especializada para tomar decisões
              seguras.
            </p>
          </div>

          <div className="lg:col-span-6">
            <ul className="w-full" aria-label="Lista de serviços imobiliários">
              {siteConfig.services.map((service) => (
                <li
                  key={service.id}
                  className="flex items-center justify-between py-5 border-b border-white/25 last:border-b-0"
                >
                  <span className="text-xl sm:text-2xl font-semibold tracking-tight text-white">
                    {service.title}
                  </span>

                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="h-5 w-5 shrink-0 text-sky-200"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
                      clipRule="evenodd"
                    />
                  </svg>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
