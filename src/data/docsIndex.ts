/**
 * Índice de documentos que el plugin local `plugins/docs-index.ts` publica como
 * global data. Se genera en build a partir del frontmatter real de cada .mdx y
 * del orden de su sidebar; no se edita a mano.
 */
import {usePluginData} from '@docusaurus/useGlobalData';

export const DOCS_INDEX_PLUGIN_NAME = 'srl-docs-index';

export interface DocsIndexEntry {
  id: string;
  title: string;
  description: string;
  permalink: string;
}

export interface DocsIndexData {
  /** Documentos por id de colección (entrada de projects.json), en orden de sidebar. */
  collections: Record<string, DocsIndexEntry[]>;
}

export function useDocsIndex(): DocsIndexData {
  return usePluginData(DOCS_INDEX_PLUGIN_NAME) as DocsIndexData;
}
