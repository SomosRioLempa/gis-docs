import type {PrismTheme} from 'prism-react-renderer';

/**
 * Temas de resaltado de código de Somos Río Lempa.
 *
 * Fondo: azul noche (tema claro) y azul profundo (tema oscuro).
 * Los colores de token son tintes claros derivados de la paleta oficial,
 * verificados con contraste ≥ 4.5:1 sobre ambos fondos.
 */
function createTheme(backgroundColor: string, commentColor: string): PrismTheme {
  return {
    plain: {color: '#E9F4FB', backgroundColor},
    styles: [
      {
        types: ['comment', 'prolog', 'doctype', 'cdata'],
        style: {color: commentColor, fontStyle: 'italic'},
      },
      {types: ['punctuation', 'operator', 'entity', 'url'], style: {color: '#C9DCEA'}},
      {
        types: ['property', 'tag', 'constant', 'symbol', 'deleted', 'boolean', 'number', 'regex', 'important', 'variable'],
        style: {color: '#F7C08A'},
      },
      {
        types: ['selector', 'attr-name', 'string', 'char', 'builtin', 'inserted'],
        style: {color: '#8FDCAE'},
      },
      {types: ['atrule', 'attr-value', 'keyword'], style: {color: '#7FD0F2'}},
      {types: ['function', 'class-name'], style: {color: '#FFFFFF'}},
    ],
  };
}

export const srlPrismLight = createTheme('#133B62', '#A9BED1');
export const srlPrismDark = createTheme('#0C4E84', '#B9CCDC');
