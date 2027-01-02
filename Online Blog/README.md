# Joyce Akré — Official Journal

Site éditorial bilingue (français / anglais) pour le blog officiel de Joyce Akré. Projet construit avec **Next.js App Router**, **React**, **TypeScript** et **Tailwind CSS 4**.

## Optimisations intégrées

- Pages rendues principalement côté serveur (React Server Components).
- Aucun runtime d'animation Motion/Framer Motion : les animations d'apparition sont gérées par CSS.
- Pas de dépendance de traduction exécutée dans le navigateur.
- Les dictionnaires et articles sont séparés par langue et importés uniquement pour la locale demandée.
- Les textes de la navigation, des formulaires, du footer, des pages, des messages de retour API et des articles sont stockés dans les dossiers `src/content/fr/` et `src/content/en/`.
- Les composants clients sont limités aux interactions nécessaires : menu, sélecteur de langue, recherche/filtrage et formulaires.
- Les textes envoyés à ces composants clients sont limités à ce dont ils ont besoin.
- Les cartes du journal reçoivent uniquement les champs nécessaires à leur affichage, pas le corps complet des articles.
- Images locales servies via `next/image`, avec tailles adaptées et image principale allégée.
- Réduction des filtres de flou et des effets CSS coûteux ; suppression du filtre de bruit SVG animé/coûteux sur le hero.
- Génération statique des pages de langue et des sept articles, avec revalidation horaire.
- Indicateur de développement Next.js masqué avec `devIndicators: false`.
- Attribut HTML `lang` défini directement dans le layout racine de chaque langue (`fr` ou `en`).

## Arborescence des traductions

```text
src/content/
├── article-index.json       # slugs et métadonnées partagés
├── types.ts                # types communs des articles
├── fr/
│   ├── messages.json       # interface, navigation et textes en français
│   └── articles.json       # les 7 articles en français
└── en/
    ├── messages.json       # interface, navigation et textes en anglais
    └── articles.json       # les 7 articles en anglais
```

Le module `src/lib/content.ts` sélectionne le dossier de langue demandé et charge ses fichiers avec des imports dynamiques. Les composants de page reçoivent donc les textes et les articles de la seule langue courante ; il n'y a plus de dictionnaire `fr/en` complet dans les composants HTML.

## Fonctionnalités

- Pages françaises sous `/fr` et anglaises sous `/en`.
- Accueil avec hero immersif, présentation, articles à la une, catégories, articles récents et newsletter.
- Pages À propos, Journal, détail d'article et Contact.
- Sept articles issus du document fourni, chacun traduit en anglais.
- Recherche textuelle et filtrage par catégorie sur le journal.
- Animations CSS discrètes avec prise en compte de `prefers-reduced-motion`.
- Formulaire de contact et newsletter reliables à Resend.
- Site responsive pour mobile, tablette et ordinateur.
- Métadonnées SEO et Open Graph localisées.

## Prérequis

- Node.js 20.9 ou supérieur.
- npm.

## Installation locale

```bash
npm install
npm run dev
```

Ouvrir ensuite [http://localhost:3000](http://localhost:3000). La racine `/` redirige vers `/fr`.

## Vérifier la version de production

```bash
npm run lint
npm run build
npm run start
```

## Dossier des images

Les miniatures des articles sont à déposer dans `src/components/images/articles/`, en gardant un nom qui reprend le titre de l’article (par exemple `Béni soit le Dieu d'Israël.JPG`). Les formats AVIF, WebP, JPG/JPEG et PNG sont acceptés. Ce dossier est prioritaire ; `src/components/images/article/`, `src/components/article/images/`, `src/components/articles/images/` et `public/images/articles/` restent des emplacements de repli.

À chaque lancement de `npm run dev` ou `npm run build`, le script prépare les images et le manifeste. Pour remplacer une image, vous pouvez garder son nom : arrêtez puis relancez le serveur de développement. Le script crée une adresse publique versionnée à partir du contenu du fichier, ce qui évite de réutiliser une miniature optimisée en cache ; les anciennes copies publiques ne sont pas supprimées.

Le visuel reçu est installé ici :

```text
public/images/albums/il-ma-repondu-cover.webp
```

Il a été redimensionné à 960 × 960 pixels et recompressé en WebP. Les dossiers suivants sont prêts à accueillir les futurs fichiers officiels :

```text
public/images/
├── portraits/    # portraits et photos de Joyce
├── backgrounds/  # fonds et textures
├── albums/       # pochettes et visuels musicaux
├── articles/     # images des billets du journal
└── logo/         # logos et déclinaisons
```

## Configuration des formulaires avec Resend

Les formulaires utilisent les routes serveur :

- `POST /api/contact`
- `POST /api/newsletter`

1. Créer un compte Resend, vérifier un domaine d'envoi et créer une Audience pour la newsletter.
2. Copier `.env.example` vers `.env.local`.
3. Renseigner `RESEND_API_KEY`, `RESEND_FROM_EMAIL` et `CONTACT_TO_EMAIL`.
4. Pour la newsletter, renseigner également `RESEND_AUDIENCE_ID`.
5. Redémarrer le serveur local.

Sans ces variables, les formulaires renvoient un message clair de configuration manquante : ils ne prétendent pas enregistrer un message ou un abonnement.

## Liens sociaux et identité

Renseigner uniquement les profils officiels confirmés dans `.env.local` :

```env
NEXT_PUBLIC_INSTAGRAM_URL=https://www.instagram.com/votre-compte-officiel
NEXT_PUBLIC_FACEBOOK_URL=https://www.facebook.com/votre-page-officielle
NEXT_PUBLIC_YOUTUBE_URL=https://www.youtube.com/@votre-chaine-officielle
NEXT_PUBLIC_SITE_URL=https://votre-domaine.tld
```

Aucun compte social n'est inventé dans le projet. Les icônes restent désactivées tant que les liens ne sont pas fournis.

## Déploiement sur Vercel

1. Pousser le dossier du projet dans un dépôt Git.
2. Importer ce dépôt dans Vercel.
3. Garder le preset Next.js et le dossier racine du projet.
4. Ajouter les variables de `.env.example` dans **Project Settings → Environment Variables**.
5. Déployer, puis contrôler `/fr`, `/en`, `/fr/blog` et `/en/blog`.

Les clés privées telles que `RESEND_API_KEY` ne doivent jamais porter le préfixe `NEXT_PUBLIC_`. Après modification des variables sur Vercel, relancer un déploiement.

## Masquer l'indicateur Next.js

`next.config.ts` contient `devIndicators: false`. Cela masque l'indicateur de développement au repos. Les erreurs de compilation ou d'exécution restent visibles, ce qui permet de les corriger.

## Ajouter ou modifier les traductions

- Textes français : `src/content/fr/messages.json`
- Textes anglais : `src/content/en/messages.json`
- Articles français : `src/content/fr/articles.json`
- Articles anglais : `src/content/en/articles.json`
- Métadonnées partagées des articles : `src/content/article-index.json`

Les identifiants d'articles doivent rester identiques dans les deux fichiers de langue et dans `article-index.json` afin que le changement de langue conserve la même page.

## Notes avant publication

- Faire relire les traductions anglaises avant mise en ligne officielle.
- Ajouter les liens YouTube, Facebook et Instagram validés.
- Ajouter une politique de confidentialité avant d'activer la newsletter publiquement.
- Pour la production, compléter la protection anti-spam et la limitation de débit des endpoints de formulaires.
