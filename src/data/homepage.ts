import type {StatsBandProps} from '../components/StatsBand';
import type {TestimonialProps} from '../components/Testimonial';

/**
 * Contenido opcional de la portada.
 *
 * Mientras un bloque sea `null`, no se muestra. Completar solo con datos
 * aprobados por la Dirección de SRL y el Equipo MIRA (ver CLAUDE.md): sin
 * cifras de ejemplo, testimonios inventados ni datos sujetos a línea base.
 */

// TODO(SRL/MIRA): cifras aprobadas, con su fuente (p. ej. PMC 2026) y fecha de corte.
export const homepageStats: StatsBandProps | null = null;

// TODO(SRL/MIRA): cita textual autorizada, con nombre y cargo de quien la firma.
export const homepageTestimonial: TestimonialProps | null = null;
