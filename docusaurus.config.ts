import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import type {PluginOptions} from '@easyops-cn/docusaurus-search-local';
import {srlPrismDark, srlPrismLight} from './src/utils/prismTheme';
import projects from './projects.json';
import docsIndexPlugin from './plugins/docs-index';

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
  // Monograma SRL del logo oficial. favicon.ico incluye 16, 32 y 48 px.
  favicon: 'favicon.ico',
  headTags: [
    {tagName: 'link', attributes: {rel: 'icon', type: 'image/png', sizes: '192x192', href: '/img/favicon-192.png'}},
    {tagName: 'link', attributes: {rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png'}},
  ],
  url: 'https://gis-docs.rio.sv',
  baseUrl: '/',
  organizationName: 'somos-rio-lempa',
  projectName: 'gis-documentacion',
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
  plugins: [
    ...documentationProjects.map(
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
    // Índice de títulos/descripciones reales para la portada (ver src/data/docsIndex.ts)
    docsIndexPlugin,
  ],
  themes: [
    [
      // Búsqueda local: el índice se genera en el build; sin servicio externo ni claves.
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        hashed: true,
        language: ['es'],
        indexDocs: true,
        indexBlog: false,
        indexPages: false,
        docsDir: documentationProjects.map((project) => project.docsPath),
        docsRouteBasePath: documentationProjects.map((project) => project.routeBasePath),
        // Docs multi-instancia: no existe el plugin "default"; se usa la primera colección.
        docsPluginIdForPreferredVersion: documentationProjects[0]?.id,
        searchBarPosition: 'right',
        searchBarShortcutHint: true,
        searchResultLimits: 8,
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
      } satisfies PluginOptions,
    ],
  ],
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
      // El logo lleva el nombre del Programa; el título se muestra como etiqueta "Docs".
      title: 'Docs',
      logo: {alt: 'Somos Río Lempa', src: 'img/brand/srl-logo-horizontal.png', width: 208, height: 40},
      hideOnScroll: false,
      items: [
        {to: '/', label: 'Inicio', position: 'left', activeBaseRegex: '^/$'},
        {
          to: '/guia-cartografica/',
          label: 'Guía cartográfica',
          position: 'left',
          activeBaseRegex: '^/guia-cartografica(/|$)',
        },
        // Búsqueda local (ver `themes`); declarada aquí para quedar antes del botón PDF.
        {type: 'search', position: 'right'},
        {
          href: 'https://gis-docs.rio.sv/downloads/guia-cartografica-somos-rio-lempa-v1.0.pdf',
          label: 'Descargar PDF',
          position: 'right',
          className: 'navbar-download',
        },
      ],
    },
    footer: {
      style: 'dark',
      // Espacio del logo en el footer (src/theme/Footer/Layout). Para cambiarlo,
      // reemplazar el archivo conservando el nombre o ajustar src/srcDark/width/height.
      logo: {
        alt: 'Somos Río Lempa',
        src: 'img/brand/srl-logo-horizontal.png',
        width: 260,
        height: 50,
      },
      links: [
        {
          title: 'Documentación',
          items: [{label: 'Guía cartográfica', to: '/guia-cartografica/'}],
        },
        {
          title: 'Contacto técnico',
          items: [
            {html: '<span class="footer__contact-role">Especialista en Sistemas de Información Geográfica</span>'},
            {label: 'susana.melgar@rio.sv', href: 'mailto:susana.melgar@rio.sv'},
          ],
        },
      ],
      copyright: `© ${new Date().getFullYear()} Programa Somos Río Lempa · Equipo MIRA`,
    },
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
    prism: {theme: srlPrismLight, darkTheme: srlPrismDark},
    tableOfContents: {minHeadingLevel: 2, maxHeadingLevel: 3},
  } satisfies Preset.ThemeConfig,
};

export default config;
