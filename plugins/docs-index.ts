import type {LoadContext, Plugin} from '@docusaurus/types';
import type {LoadedContent} from '@docusaurus/plugin-content-docs';
import type {DocsIndexData, DocsIndexEntry} from '../src/data/docsIndex';

const DOCS_PLUGIN_NAME = 'docusaurus-plugin-content-docs';

interface SidebarNode {
  type: string;
  id?: string;
  items?: SidebarNode[];
  link?: {type: string; id?: string};
}

/** Ids de documentos en el orden en que aparecen en los sidebars. */
function collectDocIds(items: SidebarNode[], ids: string[] = []): string[] {
  for (const item of items) {
    if ((item.type === 'doc' || item.type === 'ref') && item.id) ids.push(item.id);
    if (item.type === 'category') {
      if (item.link?.type === 'doc' && item.link.id) ids.push(item.link.id);
      collectDocIds(item.items ?? [], ids);
    }
  }
  return ids;
}

/**
 * Expone en global data el título, la descripción y la URL de cada documento,
 * por colección, para que la portada liste contenido real sin duplicarlo.
 */
export default function docsIndexPlugin(_context: LoadContext): Plugin {
  return {
    name: 'srl-docs-index',
    allContentLoaded({allContent, actions}) {
      const instances = (allContent[DOCS_PLUGIN_NAME] ?? {}) as Record<string, LoadedContent>;
      const collections: DocsIndexData['collections'] = {};

      for (const [collectionId, content] of Object.entries(instances)) {
        const version = content.loadedVersions[0];
        if (!version) continue;
        const byId = new Map(version.docs.map((doc) => [doc.id, doc]));
        const orderedIds = Object.values(version.sidebars).flatMap((sidebar) =>
          collectDocIds(sidebar as SidebarNode[]),
        );

        collections[collectionId] = [...new Set(orderedIds)]
          .map((id) => byId.get(id))
          .filter((doc) => doc !== undefined && !doc.unlisted)
          .map(
            (doc): DocsIndexEntry => ({
              id: doc!.id,
              title: doc!.title,
              description: doc!.description,
              permalink: doc!.permalink,
            }),
          );
      }

      actions.setGlobalData({collections} satisfies DocsIndexData);
    },
  };
}
