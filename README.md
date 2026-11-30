# Portal GIS - Somos Río Lempa

Proyecto Docusaurus desarrollado completamente en **TypeScript**.

Portal de documentación construido con Docusaurus. Publica una portada general en `https://gis-docs.rio.sv/` y la Guía cartográfica en `https://gis-docs.rio.sv/guia-cartografica/`.

## Requisitos

- Node.js 24 o superior
- npm 10 o superior

## Ejecutar localmente

```bash
npm install
npm start
```

Abre `http://localhost:3000/`. El servidor recarga automáticamente los cambios.

## Crear una compilación de producción

```bash
npm run typecheck
npm run build
npm run serve
```

El primer comando valida los tipos sin generar archivos. La salida estática se genera en `build/`. Antes de publicar, revisa la portada, la navegación de la guía, imágenes, enlaces y la descarga del PDF.

## TypeScript

La configuración usa modo estricto y cubre:

- `docusaurus.config.ts`;
- páginas y componentes React `.tsx`;
- sidebars `.ts`;
- datos tipados de colecciones; y
- el generador `scripts/add-doc-project.ts`.

Ejecuta `npm run typecheck` antes de cada compilación o publicación. El flujo de GitHub Actions realiza esta validación automáticamente.

## Publicar en GitHub Pages

1. Crea un repositorio y sube este proyecto a la rama `main`.
2. En **Settings > Pages > Build and deployment**, selecciona **GitHub Actions**.
3. El flujo `.github/workflows/deploy-pages.yml` compila y publica el sitio en cada `push` a `main`.
4. En el DNS de `rio.sv`, crea un registro **CNAME** para `gis-docs` que apunte al dominio Pages de la cuenta u organización, por ejemplo `USUARIO.github.io`.
5. En **Settings > Pages > Custom domain**, registra `gis-docs.rio.sv` y activa **Enforce HTTPS** cuando el certificado esté disponible.

El archivo `static/CNAME` ya contiene el dominio final. La configuración usa `baseUrl: '/'`, adecuada para el dominio personalizado.

## Agregar otro documento

```bash
npm run add-project -- otro-docusaurus "Título del nuevo documento"
```

El comando:

- crea `docs/otro-docusaurus/`;
- crea su archivo de navegación en `sidebars/`;
- registra la colección en `projects.json`; y
- habilita automáticamente la ruta `/otro-docusaurus/` y su tarjeta en la portada.

Después, reemplaza el contenido inicial, ajusta la metadata en `projects.json` y ejecuta `npm run typecheck && npm run build`. El generador también crea el sidebar nuevo como archivo `.ts` tipado.

### Convención de rutas

Usa rutas ASCII en minúscula, sin tildes, separadas por guiones: `guia-cartografica`, `manual-metadatos`, etc. Esto evita URLs codificadas y enlaces inconsistentes.

## Estructura

```text
.
├── docs/                         # Una carpeta por colección
├── sidebars/                     # Navegación de cada colección
├── src/pages/                    # Portada React en TypeScript (.tsx)
├── src/components/               # Componentes React tipados (.tsx)
├── src/css/custom.css            # Sistema visual Somos Río Lempa
├── static/                       # Imágenes, fuentes, PDF, CNAME
├── projects.json                 # Registro central de colecciones
├── scripts/add-doc-project.ts    # Generador TypeScript de colecciones
├── tsconfig.json                 # Configuración estricta de TypeScript
└── docusaurus.config.ts          # Configuración tipada y plugins
```

## Identidad visual

- Colores institucionales: `#149fda`, `#089e49`, `#f18e21`, `#133b62`, `#0c4e84`.
- Tipografía del sitio web, servida localmente desde `static/fonts/` (fuentes variables woff2):
  - **Fraunces**: títulos, cifras y citas. Respaldo: Constantia (Windows), Georgia.
  - **Inter**: cuerpo, navegación, botones, formularios y metadatos. Respaldo: Segoe UI (Windows), fuente del sistema.
- La tipografía del sitio web es independiente de la que la Guía cartográfica establece para los mapas.
- Los recursos gráficos se extrajeron de los PDF suministrados. Cuando existan archivos maestros SVG/PNG, deben sustituirse conservando los mismos nombres de archivo.
