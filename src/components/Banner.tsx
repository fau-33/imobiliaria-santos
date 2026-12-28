import Image from "next/image";
import { siteConfig } from "@/data/site-config";

/**
 * Centered architectural showcase banner highlighting a modern property.
 */
export function Banner() {
  return (
    <section
      aria-label="Destaque imobiliário"
      className="bg-surface pb-14 sm:pb-18 lg:pb-22"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl sm:rounded-3xl border border-brand-border shadow-sm">
          <Image
            src="/images/banner.png"
            alt={`Residência moderna apresentada pela ${siteConfig.name} em Salvador - BA`}
            width={1896}
            height={830}
            preload
            sizes="(max-width: 1152px) 100vw, 1152px"
            className="block w-full h-auto object-cover"
          />
        </div>
      </div>
    </section>
  );
}
