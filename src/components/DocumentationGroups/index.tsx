import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import clsx from 'clsx';
import type {DocumentationProject} from '../../data/projects';
import type {DocsIndexEntry} from '../../data/docsIndex';
import {toTone} from '../../data/tones';
import styles from './styles.module.css';

export interface DocumentationGroup {
  project: DocumentationProject;
  /** Páginas de la colección en orden de sidebar (sin la portada de la colección). */
  docs: DocsIndexEntry[];
}

/** "6. Información compartida…" → {number: '06', label: 'Información compartida…'} */
function splitNumberedTitle(title: string): {number?: string; label: string} {
  const match = /^(\d+)\.\s+(.+)$/.exec(title);
  return match ? {number: match[1].padStart(2, '0'), label: match[2]} : {label: title};
}

function GroupCard({project, docs}: DocumentationGroup): ReactNode {
  const tone = toTone(project.theme);
  const rootPath = `/${project.routeBasePath}/`;
  const headingId = `coleccion-${project.id}`;

  return (
    <article className={clsx(styles.card, styles[tone])} aria-labelledby={headingId}>
      <div className={styles.bar} aria-hidden="true" />
      <div className={styles.header}>
        <div>
          <p className={styles.eyebrow}>{project.eyebrow}</p>
          <h3 id={headingId} className={styles.title}>
            <Link to={rootPath}>{project.title}</Link>
          </h3>
        </div>
        <ul className={styles.meta} aria-label="Datos de la publicación">
          <li className={styles.status}>
            <span className={styles.dot} aria-hidden="true" />
            {project.status}
          </li>
          <li>Versión {project.version}</li>
          <li>{project.date}</li>
        </ul>
      </div>
      <p className={styles.description}>{project.description}</p>

      {docs.length > 0 && (
        <ol className={clsx(styles.list, docs.length > 4 && styles.listColumns)}>
          {docs.map((doc) => {
            const {number, label} = splitNumberedTitle(doc.title);
            return (
              <li key={doc.id}>
                <Link to={doc.permalink} className={styles.item}>
                  <span className={styles.number} aria-hidden={number ? undefined : true}>
                    {number ?? '•'}
                  </span>
                  <span>
                    <strong>{label}</strong>
                    {doc.description && <span className={styles.itemDescription}>{doc.description}</span>}
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      )}

      <div className={styles.footer}>
        <Link to={rootPath} className={styles.cta}>
          Consultar {project.title.toLowerCase()} <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}

interface DocumentationGroupsProps {
  groups: DocumentationGroup[];
}

export default function DocumentationGroups({groups}: DocumentationGroupsProps): ReactNode {
  return (
    <div className={clsx(styles.grid, groups.length === 1 && styles.single, groups.length === 2 && styles.double)}>
      {groups.map((group) => (
        <GroupCard key={group.project.id} {...group} />
      ))}
    </div>
  );
}
