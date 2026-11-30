import type {ReactNode} from 'react';
import styles from './styles.module.css';

export interface TestimonialProps {
  /** Cita textual aprobada para publicación. */
  quote: string;
  author: string;
  role?: string;
  /** Iniciales para el avatar (decorativo). Si se omiten, se derivan del nombre. */
  initials?: string;
}

function deriveInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

/**
 * Cita destacada en Fraunces. Solo para testimonios reales y autorizados;
 * no renderiza nada si falta la cita o el autor.
 */
export default function Testimonial({quote, author, role, initials}: TestimonialProps): ReactNode {
  if (!quote.trim() || !author.trim()) return null;

  return (
    <section className={styles.section}>
      <figure className={styles.figure}>
        <span className={styles.mark} aria-hidden="true">
          “
        </span>
        <blockquote className={styles.quote}>
          <p>{quote}</p>
        </blockquote>
        <figcaption className={styles.caption}>
          <span className={styles.avatar} aria-hidden="true">
            {initials ?? deriveInitials(author)}
          </span>
          <span>
            <strong>{author}</strong>
            {role && <span className={styles.role}>{role}</span>}
          </span>
        </figcaption>
      </figure>
    </section>
  );
}
