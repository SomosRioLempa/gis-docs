/**
 * Swizzle (eject, marcado como "safe" por Docusaurus) de Footer/Layout.
 *
 * Solo cambia la composición visual: onda superior, bloque de marca, columnas
 * y franja legal. Las columnas de enlaces, el logo y el copyright siguen siendo
 * los componentes nativos (`@theme/Footer/Links`, `Logo`, `Copyright`)
 * alimentados por `themeConfig.footer`.
 */
import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {useBaseUrlUtils} from '@docusaurus/useBaseUrl';
import ThemedImage from '@theme/ThemedImage';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {ThemeClassNames} from '@docusaurus/theme-common';
import type {Props} from '@theme/Footer/Layout';
import WaveDivider from '@site/src/components/WaveDivider';
import {footerDescription, footerPartners, legalLinks, socialLinks, type FooterPartner} from '@site/src/data/site';
import SocialIcon from './SocialIcon';
import styles from './styles.module.css';

function PartnerLogo({partner}: {partner: FooterPartner & {logo: string}}): ReactNode {
  const {withBaseUrl} = useBaseUrlUtils();
  return (
    <ThemedImage
      className={styles.partnerLogo}
      alt={partner.name}
      sources={{light: withBaseUrl(partner.logo), dark: withBaseUrl(partner.logoDark ?? partner.logo)}}
    />
  );
}

export default function FooterLayout({style, links, logo, copyright}: Props): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  const description = footerDescription ?? siteConfig.tagline;
  const social = socialLinks.filter((item) => item.href.trim() !== '');

  return (
    <footer
      className={clsx(ThemeClassNames.layout.footer.container, 'footer', styles.footer, {
        'footer--dark': style === 'dark',
      })}>
      <WaveDivider placement="above" className={styles.wave} />

      <div className={clsx('container', styles.grid, footerPartners && styles.withPartners)}>
        <div className={styles.brand}>
          {/* Espacio reservado para el logo: footer.logo en docusaurus.config.ts */}
          <div className={styles.logoSlot}>{logo}</div>
          {description && <p className={styles.description}>{description}</p>}
          {social.length > 0 && (
            <ul className={styles.social}>
              {social.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} aria-label={item.label} className={styles.socialLink}>
                    <SocialIcon network={item.network} />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        {links && <div className={styles.links}>{links}</div>}

        {footerPartners && (
          <div className={styles.partners}>
            <div className="footer__title">{footerPartners.title}</div>
            <ul className={styles.partnerList}>
              {footerPartners.items.map((partner) => {
                const {logo} = partner;
                const content = logo ? <PartnerLogo partner={{...partner, logo}} /> : partner.name;
                return (
                  <li key={partner.name} className={styles.partner}>
                    {partner.href ? <Link href={partner.href}>{content}</Link> : content}
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>

      {(copyright || legalLinks.length > 0) && (
        <div className={styles.bottom}>
          <div className={clsx('container', styles.bottomInner)}>
            {copyright}
            {legalLinks.length > 0 && (
              <nav aria-label="Legal" className={styles.legal}>
                {legalLinks.map((item) => (
                  <Link key={item.href} href={item.href}>
                    {item.label}
                  </Link>
                ))}
              </nav>
            )}
          </div>
        </div>
      )}
    </footer>
  );
}
