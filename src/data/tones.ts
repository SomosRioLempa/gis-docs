/** Tonos de acento de la paleta oficial (valor de `theme` en projects.json). */
export type SrlTone = 'water' | 'biodiversity' | 'community';

export function toTone(value: string | undefined): SrlTone {
  return value === 'biodiversity' || value === 'community' ? value : 'water';
}
