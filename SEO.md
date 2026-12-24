# SEO de DMG Corporate

État au 24 décembre 2026. Le site est en ligne sur https://dmg-corporate.github.io, pas encore déclaré à Google.

## Contrôler le site

```powershell
npm run build
```

```powershell
npm run seo
```

`scripts/check-seo.ts` lit chaque page construite et signale tout ce qui manque. Dernier résultat : 40 pages, 352 images, 766 liens internes, aucun problème.

## Ce qui est en place

| Élément | État |
| --- | --- |
| Titre et description propres à chaque page | Vérifié |
| Un seul grand titre (h1), sous-titres dans l'ordre | Vérifié |
| Texte alternatif et dimensions de toutes les images, logos compris | Vérifié |
| Adresse officielle (canonical) et versions français / anglais (hreflang) | Vérifié |
| Aperçu lors d'un partage (Open Graph, Twitter) | Vérifié |
| Données structurées : organisation (adresse, contact), fondateur, fil d'Ariane, articles | Présentes et lisibles |
| Liens et ancres internes | Aucun lien cassé |
| Plan du site : 32 pages, `robots.txt` ouvert | Vérifié |
| GEO, pour les moteurs d'IA : `llms.txt`, 21 questions-réponses par langue (`src/data/page-content.ts`), sources citées | En place |

Les huit pages de catégorie des actualités restent hors de Google (`noindex`) tant qu'elles contiennent peu d'articles.

## Mots visés

- **DMG Corporate** : le nom, objectif principal.
- **Société d'investissement** : terme employé sur tout le site.
- **Holding** : seulement dans l'article « Qu'est-ce qu'une holding ? ».
- **BRVM, bourse UEMOA, économie 2027** : articles d'actualité.

Aucun volume de recherche n'a été mesuré.

## À faire maintenant que le site est en ligne

1. Fait le 24/12/2026 : site validé dans Google Search Console (ne pas retirer `googleVerification` de `src/utils/site.ts`), plans du site envoyés, indexation demandée pour huit pages. Vérifier après quelques jours que l'état des plans du site est passé à « Opération effectuée ».
2. Ajouter l'e-mail de contact et activer le formulaire.
3. Déclarer le site dans Bing Webmaster Tools.
4. PageSpeed Insights : 100 sur 100 le 24/12/2026. Reste à tester : résultats enrichis de Google, aperçu de partage LinkedIn.
5. Relier le site depuis le portfolio et LinkedIn.

## Revue de presse

Neuf flux publics : BRVM, Financial Afrik (BRVM, français, anglais), Le Journal de l'Économie Sénégalaise, L'Économiste du Faso, La Nouvelle Tribune, African Business et TechCabal. La liste est dans `scripts/refresh-press.ts`.

**Une fois en ligne**, GitHub reconstruit le site trois fois par jour avec les derniers titres (`.github/workflows/deploy.yml`). GitHub suspend ces tâches si un dépôt public reste 60 jours sans activité : un commit ou un clic les relance.

**Avant la mise en ligne**, lancer la commande à la main :

```powershell
npm run press
```

Le résumé de `src/data/press-summary.ts` est écrit à la main. Il disparaît du site quand il a plus de 14 jours d'écart avec les titres.

On n'affiche que le titre, la source, la date et le lien. Financial Afrik et La Nouvelle Tribune interdisent la reproduction de leurs contenus. Les conditions des autres sites n'ont pas été trouvées ou n'ont pas pu être lues.
