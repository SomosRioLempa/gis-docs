import type {ReactNode} from 'react';
import SrlButton from '../SrlButton';
import styles from './styles.module.css';

export interface HeroAction {
  label: string;
  to: string;
}

interface HomepageHeroProps {
  /** Antetítulo en píldora. */
  eyebrow: string;
  /** Título principal (h1); usar <em> para la palabra resaltada en celeste. */
  title: ReactNode;
  description: ReactNode;
  primaryAction: HeroAction;
  secondaryAction?: HeroAction;
  /** Datos breves bajo los botones (lista de pares valor/etiqueta). */
  meta?: {value: ReactNode; label: ReactNode}[];
}

export default function HomepageHero({
  eyebrow,
  title,
  description,
  primaryAction,
  secondaryAction,
  meta = [],
}: HomepageHeroProps): ReactNode {
  return (
    <header className={styles.hero}>
      <div className={`container ${styles.content}`}>
        <p className={styles.eyebrow}>{eyebrow}</p>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.description}>{description}</p>
        <div className={styles.actions}>
          <SrlButton to={primaryAction.to} arrow>
            {primaryAction.label}
          </SrlButton>
          {secondaryAction && (
            <SrlButton to={secondaryAction.to} variant="outlineLight" arrow>
              {secondaryAction.label}
            </SrlButton>
          )}
        </div>
        {meta.length > 0 && (
          <dl className={styles.meta}>
            {meta.map((item, index) => (
              <div key={index}>
                <dt>{item.value}</dt>
                <dd>{item.label}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </header>
  );
}
