import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { media } from 'sanity-plugin-media';
import { schemaTypes, singletonTypes } from './schemaTypes';

export default defineConfig({
  name: 'default',
  title: 'Cabinet Dentaire du Redon',

  projectId: process.env.SANITY_STUDIO_PROJECT_ID!,
  dataset: process.env.SANITY_STUDIO_DATASET || 'production',

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Contenu')
          .items([
            // Singleton: opens the only "configuration" document directly.
            S.listItem()
              .title('Configuration')
              .id('configuration')
              .child(S.document().schemaType('configuration').documentId('configuration').title('Configuration')),
            S.divider(),
            S.documentTypeListItem('member').title('Équipe'),
            S.documentTypeListItem('specialty').title('Spécialités'),
            S.documentTypeListItem('technology').title('Technologies'),
            S.documentTypeListItem('advice').title('Conseils'),
          ]),
    }),
    // Media library: browse every image and PDF, see where each is used, delete the unused ones.
    media(),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
    // Removes the configuration from the "Create" menu.
    templates: (templates) => templates.filter(({ schemaType }) => !singletonTypes.has(schemaType)),
  },

  document: {
    // For the configuration: no duplication, no deletion.
    actions: (actions, { schemaType }) =>
      singletonTypes.has(schemaType)
        ? actions.filter(({ action }) => action && ['publish', 'discardChanges', 'restore'].includes(action))
        : actions,
  },
});
