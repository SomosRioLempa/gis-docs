import type {ReactNode} from 'react';
import clsx from 'clsx';
import styles from './styles.module.css';

/**
 * Onda SVG decorativa para la transición entre fondos.
 *
 * - `top`: se coloca en el borde superior de una sección y prolonga hacia abajo
 *   el color de la sección anterior (p. ej. hero azul noche → sección bruma).
 * - `above`: se coloca encima de un bloque (p. ej. el footer) y prolonga su
 *   color hacia arriba.
 *
 * El color se hereda de `color` (currentColor) del contenedor o de `className`.
 */
const PATHS = {
  top: 'M0,0 L0,28 C380,92 780,96 1060,58 S1350,16 1440,26 L1440,0 Z',
  above: 'M0,100 L0,72 C420,72 620,20 920,30 S1300,78 1440,58 L1440,100 Z',
} as const;

interface WaveDividerProps {
  placement: keyof typeof PATHS;
  className?: string;
}

export default function WaveDivider({placement, className}: WaveDividerProps): ReactNode {
  return (
    <svg
      className={clsx(styles.wave, styles[placement], className)}
      viewBox="0 0 1440 100"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false">
      <path fill="currentColor" d={PATHS[placement]} />
    </svg>
  );
}
