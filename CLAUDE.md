# GIS Somos Río Lempa — Documentación

## Proyecto

Portal de documentación de los procesos de Sistemas de Información Geográfica (GIS/SIG)
del Programa Somos Río Lempa (SRL), elaborado por el Equipo MIRA.

Es un sitio estático: no hay CMS, base de datos ni backend. Todo el contenido vive en Git
como archivos `.mdx`.

Stack:

- Docusaurus 3.10 (preset classic, plugin `content-docs` en modo multi-instancia)
- React 19
- TypeScript estricto
- npm (existe `package-lock.json`)
- Node.js ≥ 24 (CI usa Node 24 LTS)
- GitHub Pages vía GitHub Actions
- Búsqueda local: `@easyops-cn/docusaurus-search-local` (índice generado en el build, sin servicio externo)

---

## Estructura

```text
docs/<coleccion>/           # Una carpeta por documento/colección (.mdx)
sidebars/<coleccion>.ts     # Navegación tipada de cada colección
projects.json               # Registro central de colecciones (rutas + tarjetas de la portada)
src/data/projects.ts        # Tipado de projects.json
src/pages/index.tsx         # Portada
src/components/             # Componentes React (carpeta por componente: index.tsx + styles.module.css)
src/data/homepage.ts        # Cifras y cita de la portada (null = no se muestran; solo datos aprobados)
src/data/site.ts            # Footer: texto, redes, socios (CRS/FIAES) y enlaces legales (vacío = oculto)
src/theme/Footer/Layout/    # Único swizzle (eject "safe"): onda, marca y franja legal del footer
plugins/docs-index.ts       # Plugin local: expone títulos/descripciones reales de los docs a la portada
i18n/es/code.json           # Traducciones de interfaz (textos de la búsqueda local)
src/css/custom.css          # Sistema visual SRL
static/img/<coleccion>/     # Figuras de cada colección
static/downloads/           # PDF descargables
static/CNAME                # Dominio personalizado
scripts/add-doc-project.ts  # Generador de nuevas colecciones
docusaurus.config.ts        # Genera un plugin de docs por cada entrada de projects.json
```

Colecciones actuales: `guia-cartografica`.

### Agregar una colección nueva

Usar siempre el generador, no crear la estructura a mano:

```bash
npm run add-project -- <slug> "Título del documento"
```

Esto crea `docs/<slug>/`, `sidebars/<slug>.ts` y la entrada en `projects.json`.
Después ajustar la metadata en `projects.json` (eyebrow, description, version, date, status, theme).

Rutas y slugs: ASCII, minúsculas, sin tildes, separados por guiones (`manual-metadatos`).

### Agregar una página a una colección existente

1. Crear `docs/<coleccion>/<slug>.mdx` con frontmatter `id`, `title`, `description`
   (y `sidebar_label` si el título es largo).
2. Registrarla en `sidebars/<coleccion>.ts` en el orden correcto.
3. Si la página de introducción de la colección tiene un índice ("Contenido"), actualizarlo.
4. Enlaces internos absolutos con la ruta de la colección: `/guia-cartografica/arcgis-online`.

### Convenciones de contenido MDX

- Clases disponibles en `custom.css`: `doc-badge`, `doc-metadata`, `doc-figure`, `crs-grid` / `crs-card`.
- Figuras: `<figure className="doc-figure"><img src="/img/<coleccion>/archivo.png" alt="..." /><figcaption>...</figcaption></figure>`.
- Todo `img` lleva `alt` descriptivo.
- Imágenes en `static/img/<coleccion>/`, nombres ASCII con guiones. Optimizar antes de versionar.
- No versionar datos geográficos pesados (shapefiles, GeoPackage, rásters, .aprx, .qgz).
  Si se requieren descargas de datos, consultar antes dónde alojarlos.

---

## Comandos

```bash
npm install          # instalar dependencias
npm start            # servidor local en http://localhost:3000
npm run typecheck    # validación TypeScript
npm run build        # compilación estática en build/
npm run serve        # servir build/ localmente
```

Usar exclusivamente npm. No usar pnpm, yarn ni bun, y no introducir otro lockfile.
`package-lock.json` siempre debe mantenerse versionado.

Después de un cambio relevante ejecutar:

```bash
npm run typecheck && npm run build
```

`onBrokenLinks: 'throw'`: un enlace interno roto rompe el build. No declarar una tarea
terminada si el typecheck o el build fallan.

---

## Publicación

`.github/workflows/deploy-pages.yml` publica en GitHub Pages en cada push a `main`
(typecheck → build → deploy). Un push a `main` es una publicación pública.

Dominio definitivo: `gis-docs.rio.sv`. Debe coincidir en `static/CNAME`,
`url` de `docusaurus.config.ts`, `static/robots.txt`, enlaces absolutos y README.
No usar `gis-srl.rio.sv` (dominio anterior).

---

## Contenido técnico GIS

No inventar parámetros técnicos, procedimientos, cifras ni información del Programa.
Cuando falte contenido, usar placeholders claramente identificados (p. ej. `:::caution Pendiente`).

Ser preciso con la terminología y conservar exactamente los valores técnicos de la fuente:

- códigos EPSG, nombres de datum y proyecciones (p. ej. SIRGAS-ES2007, WGS 84);
- escalas, tolerancias, precisiones y unidades;
- nombres de capas, campos, atributos y convenciones de nombres de archivo;
- nombres de software y versiones (ArcGIS Pro, ArcGIS Online, QGIS).

No cambiar un CRS, una convención de nomenclatura o un estándar documentado sin indicar que
es un cambio de criterio y señalarlo al usuario.

Los documentos son versionados (versión y fecha en `projects.json` y en la portada de cada
colección). Un cambio sustantivo de criterio técnico implica nueva versión: preguntar antes
de modificar la versión publicada.

Los PDF de `static/downloads/` son versiones oficiales. No modificarlos ni regenerarlos.
Si el contenido web se aparta del PDF, indicarlo.

Jerarquía de autoridad del contenido:

1. Decisiones aprobadas por la Dirección de SRL y el Equipo MIRA
2. Documentos técnicos oficiales del Programa (p. ej. la Guía cartográfica en PDF)
3. Plan de Manejo de Cuenca (PMC 2026) para caracterización territorial
4. Fuentes públicas CRS/FIAES

No usar cifras territoriales antiguas si el PMC 2026 tiene una más reciente.
No publicar contenido TBD, tentativo o sujeto a línea base.

Separar siempre: Somos Río Lempa (el Programa) · la cuenca (territorio) ·
Plan de Manejo de Cuenca (instrumento compartido) · metas/resultados de SRL.
No llamar al PMC "el plan de SRL".

---

## Ámbito geográfico del Programa

El río Lempa es una cuenca trinacional compartida por El Salvador, Honduras y Guatemala.

Los recursos financieros de Somos Río Lempa solo pueden destinarse a intervenciones:

1. dentro del territorio de la República de El Salvador; y
2. dentro de la delimitación de la cuenca del río Lempa en El Salvador.

Nunca presentar, en mapas, ejemplos o texto, proyectos, inversiones, beneficiarios o
intervenciones financiadas por SRL fuera de ese ámbito.

Guatemala y Honduras pueden aparecer solo como contexto hidrológico, geográfico o de
cooperación transfronteriza.

Distinguir siempre (no son equivalentes):

- cuenca trinacional del río Lempa;
- porción salvadoreña de la cuenca;
- territorios prioritarios de intervención;
- proyectos financiados por Somos Río Lempa.

Al documentar procesos GIS, estas cuatro categorías deben corresponder a capas o
delimitaciones distintas y nombrarse sin ambigüedad.

---

## Datos personales y secretos

- No incluir en la documentación datos personales de beneficiarios, ubicaciones exactas de
  viviendas o predios privados, ni información sensible de comunidades.
- No versionar credenciales, tokens de ArcGIS Online, API keys ni archivos `.env`.
- No leer ni mostrar el contenido de `.env*`.
- El único contacto público configurado es el del footer; no agregar otros correos sin autorización.

---

## Identidad visual

Paleta oficial (definida como variables en `src/css/custom.css`):

- Agua: `#149FDA` (`--srl-blue`)
- Biodiversidad: `#089E49` (`--srl-green`)
- Comunidad: `#F18E21` (`--srl-orange`)
- Azul noche: `#133B62` (`--srl-dark-blue`)
- Azul profundo: `#0C4E84` (`--srl-navy`)

No introducir nuevos colores de marca sin una decisión explícita. Usar las variables CSS,
no valores hex sueltos. Los tonos de `--ifm-color-primary*` y los ajustes de modo oscuro son
derivados de interfaz, no colores de marca.

Tipografía del sitio web (servida localmente desde `static/fonts/`, woff2 variables):

- Fraunces (`--srl-display`): títulos, cifras y citas.
- Inter (`--srl-sans`, base de `--ifm-font-family-base`): cuerpo, navegación, botones,
  formularios y metadatos.

Respaldo institucional en Windows: Constantia para Fraunces y Segoe UI para Inter.

No sustituir estas tipografías sin autorización. Usar las variables CSS, no nombres de fuente sueltos.

La tipografía del sitio web es independiente de la tipografía para mapas que define la
Guía cartográfica (Sitka / Montserrat en la versión 1.0). No cambiar ese criterio
cartográfico sin una decisión explícita y una nueva versión de la guía.

Logotipos en `static/img/brand/`. Reemplazar recursos gráficos conservando los nombres de archivo.

---

## Accesibilidad y responsive

Objetivo: WCAG 2.2 AA.

- contraste suficiente en modo claro y oscuro (el sitio admite ambos);
- `alt` en todas las imágenes y figuras con `figcaption` cuando aporte contexto;
- jerarquía de encabezados correcta (un solo `h1` por página, sin saltos de nivel);
- tablas con encabezados;
- navegación por teclado y focus visible;
- animaciones respetando `prefers-reduced-motion`.

Mobile-first. Probar como mínimo a 375, 768, 1024 y 1440 px. Evitar scroll horizontal
(revisar tablas anchas y figuras).

---

## Rendimiento y dependencias

- Preferir Markdown/MDX y CSS existente antes que nuevos componentes.
- No agregar dependencias si el comportamiento se puede lograr con Docusaurus y lo ya instalado.
- Mantener las versiones de `@docusaurus/*` alineadas entre sí.

---

## Git

Rama estable: `main` (cada push publica el sitio).

Para cambios importantes usar `feature/<nombre>`, p. ej. `feature/manual-metadatos`.

Antes de editar: `git status`.

- No hacer commits ni push por iniciativa propia; solo cuando el usuario lo solicite.
- No hacer `git push --force`.
- Nunca modificar `.gitignore` para incluir secretos.

---

## Forma de trabajo

Preferir cambios pequeños y verificables sobre refactors amplios.
No reescribir componentes o páginas que funcionan solo por preferencia estética.

Antes de implementar:

1. revisar el contenido y código relacionados;
2. identificar el cambio mínimo;
3. implementar;
4. validar (`npm run typecheck && npm run build`);
5. explicar qué cambió.

Escribir la documentación en español, con tono técnico, claro y dirigido a socios en
territorio, consultores y equipos técnicos.

Si una solicitud entra en conflicto con este documento, señalar el conflicto antes de implementar.
