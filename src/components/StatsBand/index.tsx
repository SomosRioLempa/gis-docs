import type {ReactNode} from 'react';
import clsx from 'clsx';
import type {SrlTone} from '../../data/tones';
import SectionHeading from '../SectionHeading';
import styles from './styles.module.css';

export interface StatItem {
  /** Cifra ya formateada (p. ej. "12 500"). Solo datos aprobados por SRL / MIRA. */
  value: string;
  unit?: string;
  label: string;
  description?: string;
  tone: SrlTone;
}

export interface StatsBandProps {
  eyebrow?: string;
  title: ReactNode;
  /** Fuente o fecha de corte de las cifras; se muestra bajo el título. */
  source?: ReactNode;
  items: StatItem[];
}

/**
 * Banda azul noche con cifras destacadas.
 * No renderiza nada si no hay cifras: nunca usar valores de ejemplo.
 */
export default function StatsBand({eyebrow, title, source, items}: StatsBandProps): ReactNode {
  if (items.length === 0) return null;

  return (
    <section className={styles.band} aria-labelledby="cifras-titulo">
      <div className={styles.glow} aria-hidden="true" />
      <div className={clsx('container', styles.layout)}>
        <SectionHeading id="cifras-titulo" eyebrow={eyebrow} title={title} description={source} tone="onDark" />
        <ul className={styles.list}>
          {items.map((item) => (
            <li key={item.label} className={styles[item.tone]}>
              <p className={styles.value}>
                {item.value}
                {item.unit && <small>{item.unit}</small>}
              </p>
              <div>
                <h3 className={styles.label}>{item.label}</h3>
                {item.description && <p className={styles.description}>{item.description}</p>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
