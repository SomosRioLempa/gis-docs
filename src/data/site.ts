/**
 * Datos institucionales configurables del sitio (footer).
 *
 * Todo bloque vacío o `null` no se muestra. Completar solo con URLs y textos
 * aprobados; no usar `href="#"` ni enlaces provisionales (ver CLAUDE.md).
 * Las columnas de enlaces, el logo y el copyright del footer se configuran en
 * `themeConfig.footer` de docusaurus.config.ts.
 */

export type SocialNetwork = 'facebook' | 'instagram' | 'youtube' | 'linkedin';

export interface SocialLink {
  network: SocialNetwork;
  /** Nombre accesible del enlace, p. ej. "Facebook de Somos Río Lempa". */
  label: string;
  /** URL oficial. Mientras esté vacía, el icono no se muestra. */
  href: string;
}

export interface FooterPartner {
  /** Nombre de la organización: texto alternativo del logo y respaldo si no hay logo. */
  name: string;
  /** Ruta dentro de static/, p. ej. 'img/brand/crs-logo.svg'. Sin logo se muestra el nombre. */
  logo?: string;
  /** Versión para modo oscuro (opcional), si el logo no se lee sobre azul. */
  logoDark?: string;
  href?: string;
}

export interface FooterPartners {
  title: string;
  items: FooterPartner[];
}

export interface LegalLink {
  label: string;
  href: string;
}

/**
 * Texto institucional bajo el logo del footer. `null` usa el `tagline` de
 * docusaurus.config.ts.
 */
// TODO(SRL): texto de misión aprobado para el footer, si se quiere distinto del tagline.
export const footerDescription: string | null = null;

// URLs oficiales. Un icono solo aparece si su `href` tiene valor.
export const socialLinks: SocialLink[] = [
  {network: 'facebook', label: 'Facebook de Somos Río Lempa', href: 'https://www.facebook.com/somosriolempa.sv'},
  {network: 'instagram', label: 'Instagram de Somos Río Lempa', href: 'https://www.instagram.com/somosriolempa.sv/'},
  {network: 'youtube', label: 'YouTube de Somos Río Lempa', href: 'https://www.youtube.com/@somosriolempa_sv'},
  {network: 'linkedin', label: 'LinkedIn de Somos Río Lempa', href: 'https://www.linkedin.com/company/somosriolempa-sv'},
];

// Logos en static/img/brand/ (caja blanca de 124 × 64 px útiles). Sin `logo` se muestra el nombre.
export const footerPartners: FooterPartners | null = {
  title: 'Co-líderes del programa',
  items: [
    {name: 'CRS', logo: 'img/brand/crs-logo.svg', href: 'https://www.crs.org/'},
    {name: 'FIAES', logo: 'img/brand/fiaes-logo.png', href: 'https://fiaes.org/'},
  ],
};

// TODO(SRL): URLs de política de privacidad y términos de uso.
export const legalLinks: LegalLink[] = [];
