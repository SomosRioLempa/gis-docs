import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import clsx from 'clsx';
import styles from './styles.module.css';

export type SrlButtonVariant = 'primary' | 'outline' | 'outlineLight';

interface SrlButtonProps {
  /** Ruta interna, ancla (#id) o URL externa. Link de Docusaurus resuelve cada caso. */
  to: string;
  children: ReactNode;
  variant?: SrlButtonVariant;
  size?: 'md' | 'sm';
  /** Muestra la flecha animada al final. */
  arrow?: boolean;
  className?: string;
}

export default function SrlButton({
  to,
  children,
  variant = 'primary',
  size = 'md',
  arrow = false,
  className,
}: SrlButtonProps): ReactNode {
  return (
    <Link to={to} className={clsx(styles.button, styles[variant], size === 'sm' && styles.sm, className)}>
      {children}
      {arrow && (
        <span className={styles.arrow} aria-hidden="true">
          →
        </span>
      )}
    </Link>
  );
}
