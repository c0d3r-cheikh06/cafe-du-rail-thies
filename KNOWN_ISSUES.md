# Points Connus, Limites & Éléments en Attente (`KNOWN_ISSUES.md`)

> Journal transparent des limites actuelles du projet V1 et des actions requises avant lancement public définitif.

---

## 1. Éléments commerciaux & documentaires en attente de validation propriétaire

1. **Logo haute résolution / vectoriel manquant** :
   - Le site utilise actuellement la référence `logo-cafe-du-rail-reference.png` (`225 × 225 px` sur fond blanc), intégrée proprement dans un médaillon circulaire sans redessin arbitraire.
   - **Action** : demander au propriétaire le fichier source vectoriel (`.svg`, `.ai`, `.pdf`) ou un PNG HD transparent (`>= 1200 px`).
2. **Photographie brute de la façade & reportage culinaire sur place** :
   - La référence `facade-cafe-du-rail-original.jpg` provient d'une capture Google Maps (cadrée proprement dans `public/assets/photos/` pour exclure les icônes d'interface).
   - Aucune photographie authentique de l'intérieur, des plats, pizzas, burgers, brunchs, boissons ou produits du concept store n'a encore été fournie.
   - **Action** : réaliser ou récupérer la série photo officielle listée dans `docs/assets/ASSET_CREDITS.md`.
3. **Menu officiel, prix en FCFA, horaires et liens sociaux** :
   - Conformément à l'interdiction absolue d'inventer des données commerciales (sections 19 et 22), `MENU_ITEMS` (`src/data/menu.ts`), `BOUTIQUE_PRODUCTS` (`src/data/boutique.ts`), les horaires d'ouverture (`src/data/business.ts`) et l'histoire propre de l'établissement (`src/data/history.ts`) affichent explicitement un état transparent d'attente ou de confirmation.
   - **Action** : compléter `src/data/business.ts`, `src/data/menu.ts`, `src/data/boutique.ts` et `src/data/history.ts` dès réception des éléments validés (notamment vérifier le numéro `+221 77 350 50 50` pour WhatsApp).

---

## 2. Limites techniques connues (V2)

1. **Back-office administrable reporté à la phase suivante** :
   - Décision validée : réservations transmises par message WhatsApp prérempli et contenus pilotés par fichiers structurés TypeScript (`src/data/`). Aucune interface d'administration ni base de données n'est déployée à ce stade.
2. **Version anglaise (`en.ts`) prête mais désactivée** :
   - L'architecture i18n (`src/i18n/`) contient déjà `en.ts`, mais seul `'fr'` est exposé dans `ENABLED_LOCALES` en attendant relecture complète des traductions anglaises.
3. **Avertissement de chunk `vendor-three` (`536,31 kB` brut / `140,08 kB` gzip)** :
   - Vite signale un chunk > 500 kB avant gzip sur `three` : ce chunk reste isolé en chargement asynchrone (`import('../railway/RailwayController')`) afin de ne pas bloquer l'affichage initial de la page ni la consultation de la carte.
4. **Contraintes disque du poste de développement** :
   - Disque `C:\` restreint (`~3,28 Go` libres après renouvellement des polices V2 et builds) : les captures temporaires restent stockées dans le dossier scratch hors dépôt Git pour ne pas alourdir `C:\Users\chkth\Documents\cafe`.
