import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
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
            // Singleton : ouvre directement l'unique document « configuration ».
            S.listItem()
              .title('Configuration')
              .id('configuration')
              .child(S.document().schemaType('configuration').documentId('configuration').title('Configuration')),
            S.divider(),
            S.documentTypeListItem('membre').title('Équipe'),
            S.documentTypeListItem('technologie').title('Technologies'),
          ]),
    }),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
    // Retire la configuration du menu « Créer ».
    templates: (templates) => templates.filter(({ schemaType }) => !singletonTypes.has(schemaType)),
  },

  document: {
    // Pour la configuration : ni duplication, ni suppression.
    actions: (actions, { schemaType }) =>
      singletonTypes.has(schemaType)
        ? actions.filter(({ action }) => action && ['publish', 'discardChanges', 'restore'].includes(action))
        : actions,
  },
});
