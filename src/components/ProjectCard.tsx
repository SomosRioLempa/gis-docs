import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import type {DocumentationProject} from '../data/projects';
import styles from './ProjectCard.module.css';

function MapIcon(): ReactNode {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={styles.icon}>
      <path
        d="M8 14l15-6 18 7 15-6v41l-15 6-18-7-15 6z"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M23 8v41M41 15v41" fill="none" stroke="currentColor" strokeWidth="3" />
      <path
        d="M13 33c7-8 12 5 19-4s12 6 20-2"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

interface ProjectCardProps {
  project: DocumentationProject;
}

export default function ProjectCard({project}: ProjectCardProps): ReactNode {
  return (
    <article className={`${styles.card} ${styles[project.theme] ?? ''}`}>
      <div className={styles.topline}>
        <span className={styles.status}>
          <span />
          {project.status}
        </span>
        <span className={styles.version}>v{project.version}</span>
      </div>
      <div className={styles.iconWrap}>
        <MapIcon />
      </div>
      <p className={styles.eyebrow}>{project.eyebrow}</p>
      <h3>{project.title}</h3>
      <p className={styles.description}>{project.description}</p>
      <div className={styles.footer}>
        <span>{project.date}</span>
        <Link
          className={styles.link}
          to={`/${project.routeBasePath}/`}
          aria-label={`Abrir ${project.title}`}>
          Consultar guía <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}
