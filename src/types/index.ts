/**
 * Represents a physical office location for the real estate agency.
 */
export interface Office {
  id: string;
  name: string;
  address: string;
  phone: string;
  phoneLink: string;
  email: string;
  whatsappNumber: string;
  whatsappMessage: string;
}

/**
 * Represents a service offered by the agency.
 */
export interface ServiceItem {
  id: string;
  title: string;
}

/**
 * External social media profile links.
 */
export interface SocialLinks {
  instagram: string;
  facebook: string;
  linkedin: string;
}

/**
 * Centralized configuration and static content for the site.
 */
export interface SiteConfig {
  name: string;
  tagline: string;
  businessHours: string;
  mainPhone: string;
  creci: string;
  demoNotice: string;
  services: ServiceItem[];
  offices: Office[];
  socialLinks: SocialLinks;
}
