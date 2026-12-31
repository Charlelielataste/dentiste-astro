# SuperDent — maquette Astro + Tailwind

Maquette de démonstration d'un site de cabinet dentaire (marque fictive « SuperDent », Marseille).
Toutes les coordonnées, noms de praticiens et membres de l'équipe sont **fictifs** (n° de téléphone factice : 04 00 00 00 00).
Habillage « verre / 3D bleu » inspiré de Celestia Smiles.

## Lancer

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # site statique dans dist/
```

## Stack

- Astro (rendu statique) + Tailwind CSS v4 (tokens dans `src/styles/global.css`, bloc `@theme`)
- MapLibre GL + tuiles OpenFreeMap (sans clé ni cookie) pour la carte du contact, aux couleurs du site (`src/scripts/map.ts`)
- GSAP + ScrollTrigger + Lenis pour les animations (`src/scripts/motion.ts`)
- Animations désactivées automatiquement si `prefers-reduced-motion`

## Structure

```
src/
  data/content.ts      contenus provisoires (praticiens, soins, horaires…)
  lib/content.ts       couche d'accès au contenu  ← seul fichier à changer pour brancher Sanity
  components/          sections de l'accueil + Glass.astro (visuels 3D en SVG)
  pages/               index + /equipe/[slug], /specialites/[slug], /technologies/[slug], /conseils, /conseils/[slug]
  layouts/Base.astro   head, SEO, JSON-LD
```

## Brancher Sanity (plus tard)

Remplacer le contenu de `src/lib/content.ts` par des requêtes GROQ. Les composants n'ont pas à changer.
Schémas existants (`studio/schemaTypes/`) : `configuration` (singleton), `member`, `specialty`, `technology`, `advice`, plus les textes riches `richText` et `articleText`.
Schémas à créer : `stat`, `value`.

Convention : identifiants et commentaires en anglais ; textes affichés et URL en français.

### Données de démonstration (seed)

Depuis `studio/` :

```sh
npx sanity exec scripts/seed.ts -- --dry-run                 # n'écrit rien : JSON + PDF dans un dossier temporaire
npx sanity exec scripts/seed.ts --with-user-token            # crée ou met à jour
npx sanity exec scripts/seed.ts --with-user-token -- --clean # supprime uniquement les documents du seed
```

Contenu dans `studio/seed/data.ts` : 10 membres (5 praticiens, 5 chargés d’accueil), 5 technologies, 6 spécialités (icônes dans `studio/seed/icons/`) et 10 conseils. Photos Pexels (licence libre), textes provisoires à faire relire par le cabinet. Les identifiants commencent par `seed-` : relancer le script remplace ces documents et supprime ceux retirés de `data.ts`, sans toucher à ceux saisis dans le Studio. Les PDF des conseils sont imprimés depuis le texte avec Chrome headless (`CHROME_PATH` pour un autre chemin).

## À faire / à valider avec le client

- **Visuels 3D** : `Glass.astro` dessine des placeholders en SVG. À remplacer par de vrais rendus (WebP/AVIF, fond transparent).
- **Photos** praticiens, équipe et cabinet (emplacements « Photo à venir »).
- **Chiffres clés** (7 praticiens, 15 personnes…) fictifs : à remplacer par ceux du client.
- **Textes provisoires** des pages équipe / spécialités / technologies : à faire relire par le cabinet (déontologie : pas de promesse de résultat).
- **Conseils** (`/conseils`, `/conseils/[slug]`) : saisis dans Sanity (`advice` : titre, catégorie, date, introduction, article en texte riche, lien vidéo et PDF facultatifs : sans eux, le lecteur ou le bouton est masqué). Les PDF sont copiés depuis Sanity au build et servis par l'hébergeur (`/conseils/<slug>.pdf`). Les titres et textes des deux catégories restent dans `src/data/content.ts`. La section de l'accueil est masquée tant qu'aucun conseil n'est publié.
- **Rendez-vous** : uniquement par téléphone ; le bouton « Prendre RDV » des pages de l'équipe mène à `/#contact`.
- **Mentions légales et confidentialité** (`/mentions-legales`, `/politique-de-confidentialite`) : compléter l'objet `legal` de `src/data/content.ts` (les manques sont surlignés sur les pages), puis faire valider les textes. À mettre à jour si un service externe change (carte, vidéos, statistiques). Les images et PDF Sanity sont copiés au build et servis par l'hébergeur : les visiteurs ne contactent pas Sanity.
- `<meta name="robots" content="noindex">` est présent dans `Base.astro` : à retirer à la mise en ligne.
