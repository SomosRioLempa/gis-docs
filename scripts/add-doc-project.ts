#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

interface DocumentationProject {
  id: string;
  title: string;
  eyebrow: string;
  description: string;
  routeBasePath: string;
  docsPath: string;
  sidebarPath: string;
  version: string;
  date: string;
  status: string;
  theme: string;
  featured: boolean;
}

const slug = process.argv[2];
const title = process.argv.slice(3).join(' ');

if (!slug || !title || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
  console.error('Uso: npm run add-project -- otro-documento "Título del documento"');
  console.error('La ruta debe usar minúsculas ASCII, números y guiones.');
  process.exit(1);
}

const root = process.cwd();
const projectsPath = path.join(root, 'projects.json');
const projects = JSON.parse(
  fs.readFileSync(projectsPath, 'utf8'),
) as DocumentationProject[];

if (
  projects.some(
    (project) => project.id === slug || project.routeBasePath === slug,
  )
) {
  console.error(`Ya existe un proyecto con la ruta "${slug}".`);
  process.exit(1);
}

const docsPath = `docs/${slug}`;
const sidebarPath = `sidebars/${slug}.ts`;

fs.mkdirSync(path.join(root, docsPath), {recursive: true});
fs.writeFileSync(
  path.join(root, docsPath, 'introduccion.mdx'),
  `---\nid: introduccion\nslug: /\ntitle: ${title}\nsidebar_label: Inicio\n---\n\n# ${title}\n\nAgrega aquí la introducción del nuevo documento.\n`,
);
fs.writeFileSync(
  path.join(root, sidebarPath),
  `import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';\n\nconst sidebars: SidebarsConfig = {docsSidebar: ['introduccion']};\n\nexport default sidebars;\n`,
);

projects.push({
  id: slug,
  title,
  eyebrow: 'Nueva colección',
  description: 'Descripción pendiente.',
  routeBasePath: slug,
  docsPath,
  sidebarPath,
  version: '1.0',
  date: 'Fecha pendiente',
  status: 'Borrador',
  theme: 'water',
  featured: false,
});

fs.writeFileSync(projectsPath, `${JSON.stringify(projects, null, 2)}\n`);
console.log(
  `Proyecto creado en /${slug}/. Actualiza projects.json y agrega su contenido en ${docsPath}.`,
);
