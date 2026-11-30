import type {ReactNode} from 'react';
import clsx from 'clsx';
import styles from './styles.module.css';

interface SectionHeadingProps {
  /** Antetítulo corto en mayúsculas con línea de acento. */
  eyebrow?: string;
  /** Título; puede incluir <em> para resaltar una palabra. */
  title: ReactNode;
  description?: ReactNode;
  /** id del título, para aria-labelledby de la sección. */
  id?: string;
  as?: 'h2' | 'h3';
  /** `onDark` para secciones con fondo azul noche. */
  tone?: 'default' | 'onDark';
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  id,
  as = 'h2',
  tone = 'default',
  className,
}: SectionHeadingProps): ReactNode {
  const HeadingTag = as;
  return (
    <div className={clsx(styles.heading, tone === 'onDark' && styles.onDark, className)}>
      {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
      <HeadingTag id={id} className={styles.title}>
        {title}
      </HeadingTag>
      {description && <p className={styles.description}>{description}</p>}
    </div>
  );
}
