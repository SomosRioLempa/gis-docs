import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import {themes as prismThemes} from 'prism-react-renderer';
import projects from './projects.json';

interface DocumentationProjectConfig {
  id: string;
  docsPath: string;
  routeBasePath: string;
  sidebarPath: string;
}

const documentationProjects = projects as DocumentationProjectConfig[];

const config: Config = {
  title: 'GIS Somos Río Lempa',
  tagline: 'Documentación geográfica abierta, clara y reutilizable',
  favicon: 'img/favicon.svg',
  url: 'https://gis-srl.rio.sv',
  baseUrl: '/',
  organizationName: 'somos-rio-lempa',
  projectName: 'gis-srl-documentacion',
  trailingSlash: false,
  onBrokenLinks: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },
  i18n: {
    defaultLocale: 'es',
    locales: ['es'],
    localeConfigs: {es: {label: 'Español', htmlLang: 'es-SV'}},
  },
  plugins: documentationProjects.map(
    (project) =>
      [
        '@docusaurus/plugin-content-docs',
        {
          id: project.id,
          path: project.docsPath,
          routeBasePath: project.routeBasePath,
          sidebarPath: require.resolve(`./${project.sidebarPath}`),
          breadcrumbs: true,
          showLastUpdateAuthor: false,
          showLastUpdateTime: false,
          remarkPlugins: [],
          rehypePlugins: [],
        },
      ] satisfies [string, Record<string, unknown>],
  ),
  presets: [
    [
      'classic',
      {
        docs: false,
        blog: false,
        pages: {},
        theme: {customCss: require.resolve('./src/css/custom.css')},
        sitemap: {
          changefreq: 'monthly',
          priority: 0.7,
          ignorePatterns: ['/search/**'],
        },
      } satisfies Preset.Options,
    ],
  ],
  themeConfig: {
    image: 'img/social-card.svg',
    metadata: [
      {
        name: 'keywords',
        content: 'Somos Río Lempa, GIS, SIG, cartografía, El Salvador, documentación',
      },
      {name: 'theme-color', content: '#0c4e84'},
    ],
    navbar: {
      title: 'GIS · Somos Río Lempa',
      logo: {alt: 'Somos Río Lempa', src: 'img/brand/srl-logo.png'},
      hideOnScroll: true,
      items: [
        {to: '/', label: 'Inicio', position: 'left'},
        {
          to: '/guia-cartografica/',
          label: 'Guía cartográfica',
          position: 'left',
          activeBaseRegex: '/guia-cartografica/',
        },
        {
          href: 'https://gis-srl.rio.sv/downloads/guia-cartografica-somos-rio-lempa-v1.0.pdf',
          label: 'Descargar PDF',
          position: 'right',
          className: 'navbar-download',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Documentación',
          items: [{label: 'Guía cartográfica', to: '/guia-cartografica/'}],
        },
        {
          title: 'Recursos',
          items: [
            {
              label: 'Descargar guía original (PDF)',
              href: 'https://gis-srl.rio.sv/downloads/guia-cartografica-somos-rio-lempa-v1.0.pdf',
            },
          ],
        },
        {
          title: 'Contacto técnico',
          items: [{label: 'susana.melgar@rio.sv', href: 'mailto:susana.melgar@rio.sv'}],
        },
      ],
      copyright: `Programa Somos Río Lempa · Equipo MIRA · ${new Date().getFullYear()}`,
    },
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
    prism: {theme: prismThemes.github, darkTheme: prismThemes.dracula},
    tableOfContents: {minHeadingLevel: 2, maxHeadingLevel: 3},
  } satisfies Preset.ThemeConfig,
};

export default config;
