import type { SiteConfig } from "@/types";

/**
 * Centralized mock site configuration for Imobiliária Santos (Salvador - BA).
 * All addresses, phone numbers, emails, and credentials are fictional demo data.
 */
export const siteConfig: SiteConfig = {
  name: "Imobiliária Santos",
  tagline: "A imobiliária que te ajuda no sonho do seu imóvel",
  businessHours: "Atendimento de segunda a sexta, das 9h às 18h",
  mainPhone: "(71) 3000-0000",
  creci: "CRECI/BA 00000-J",
  demoNotice:
    "Site demonstrativo fictício para Salvador - BA. Endereços, telefones, e-mails e CRECI são meramente ilustrativos.",
  services: [
    { id: "venda", title: "Venda" },
    { id: "aluguel", title: "Aluguel" },
    { id: "financiamento", title: "Financiamento" },
    { id: "parcerias", title: "Parcerias" },
  ],
  offices: [
    {
      id: "caminho-das-arvores",
      name: "Escritório Caminho das Árvores",
      address: "Av. Tancredo Neves, Caminho das Árvores, Salvador - BA",
      phone: "(71) 3000-0001",
      phoneLink: "tel:+557130000001",
      email: "caminho@imobiliariasantos.example",
      whatsappNumber: "557130000001",
      whatsappMessage:
        "Olá! Gostaria de mais informações sobre imóveis no Escritório Caminho das Árvores.",
    },
    {
      id: "paralela",
      name: "Escritório Paralela",
      address: "Av. Luís Viana Filho (Paralela), Salvador - BA",
      phone: "(71) 3000-0002",
      phoneLink: "tel:+557130000002",
      email: "paralela@imobiliariasantos.example",
      whatsappNumber: "557130000002",
      whatsappMessage:
        "Olá! Gostaria de mais informações sobre imóveis no Escritório Paralela.",
    },
    {
      id: "pituba",
      name: "Escritório Pituba",
      address: "Pituba, Salvador - BA",
      phone: "(71) 3000-0003",
      phoneLink: "tel:+557130000003",
      email: "pituba@imobiliariasantos.example",
      whatsappNumber: "557130000003",
      whatsappMessage:
        "Olá! Gostaria de mais informações sobre imóveis no Escritório Pituba.",
    },
  ],
  socialLinks: {
    instagram: "https://imobiliariasantos.example/instagram",
    facebook: "https://imobiliariasantos.example/facebook",
    linkedin: "https://imobiliariasantos.example/linkedin",
  },
};
