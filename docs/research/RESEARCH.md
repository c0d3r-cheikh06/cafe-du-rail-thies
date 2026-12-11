# Phase A — Recherche documentaire, audit environnement & inventaire des validations

> Document vivant établi avant toute conception visuelle ou écriture de code applicatif.  
> Règle éditoriale stricte : aucune information non vérifiée directement auprès du propriétaire ou de sources documentaires fiables n'est considérée comme publiable.

---

## 1. Audit de l'environnement de développement (`2026-12-11`)

Conformément à la section 24 du cahier des charges, un audit non destructif du poste a été réalisé dans `C:\Users\chkth\Documents\cafe`.

### 1.1 État du répertoire et ressources système

| Élément | État observé | Impact technique |
| :--- | :--- | :--- |
| Répertoire projet | `C:\Users\chkth\Documents\cafe` (vide, aucun fichier, aucun dépôt Git) | Projet indépendant à initialiser sous Git après validation du démarrage. |
| Disque `C:\` | **4,77 Go libres** sur **236,73 Go** | **Contrainte critique.** Limiter strictement la taille des dépendances (`node_modules`), éviter les duplications d'environnements, les téléchargements lourds et privilégier `pnpm` + architecture légère (monorepo/app unique). |
| Mémoire RAM | Non mesurable en mode sandbox (`Get-CimInstance` / `systeminfo` restreints) | Prévoir des builds légers et un rendu 3D optimisé (LOD, textures procédurales/compactes, pas de scènes géantes non compressées). |

### 1.2 Outils et navigateurs disponibles

- **Runtimes & gestionnaires** : Node.js `v24.11.1`, npm `11.6.4`, pnpm `12.4.1`, Python `3.12.10` (avec `Pillow 13.0.0`), Git `2.52.0.windows.1`.
- **Paquets globaux npm détectés** : `typescript@5.9.3`, `@angular/cli@21.0.0`, `firebase-tools@15.10.0`, `asar@3.2.0`, `opencode-ai@1.18.21`.
- **Navigateurs installés pour contrôle visuel et captures** :
  - Microsoft Edge (`C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe`)
  - Google Chrome (`C:\Program Files\Google\Chrome\Application\chrome.exe`)
- **Absents** : `bun`, `deno`, `ffmpeg`, `magick` (ImageMagick). Note : Python `Pillow 13.0.0` est déjà présent et permet de traiter/optimiser localement des images (WebP/AVIF selon codecs, redimensionnement, analyse de palette) sans installation lourde supplémentaire.

---

## 2. Documents visuels officiels : analyse des références transmises

Les deux fichiers de référence fournis dans `C:\Users\chkth\Documents\cafe\references\` ont été analysés par inspection visuelle et échantillonnage pixel à pixel (`Pillow 13.0.0`) :

1. **`facade-cafe-du-rail-original.jpg` / `facade-cafe-du-rail.png` (`1023 × 739 px`)** :
   - **Nature du fichier** : capture d'écran issue de Google Maps (« LE CAFÉ DU RAIL · il y a 3 ans », avec boutons `<`, `>`, `X` en incrustation).
   - **Éléments architecturaux observés** : façade peinte en **bleu pétrole / turquoise profond** (`#3B5257` / `#385150`), soubassement en **carrelage carré charbon-espresso** (`#2C2624`), piliers verticaux et bardage « concept store » en **bois naturel doré** (`#826544`), claustra en lattes de bois portant l'enseigne en relief « Café du Rail / RESTAURANT », fenêtres à petits carreaux métalliques sombres, store banne rayé blanc/taupe, grands cactus/euphorbes en pots et ombre portée d'arbres sur le parvis.
   - **Point d'attention** : une photographie brute haute résolution sans interface Google Maps devra être réalisée ou fournie avant mise en production finale.
2. **`logo-cafe-du-rail-reference.png` (`225 × 225 px`)** :
   - **Nature du fichier** : PNG à fond blanc opaque (`#FFFFFF`), basse résolution (`225 × 225`), destiné à l'analyse et au prototypage fidèle.
   - **Composition** : anneau circulaire à coups de pinceau dynamiques en **bleu pétrole sourd** (`#4E7A78` / `#235058`), lettrage manuscrit « Café du Rail » débordant légèrement du cercle (« Café » et « Rail » en **turquoise océan** `#198AA1` avec ombre portée charbon, « du » en **encre noire** `#080A0A`), souligné par deux courbes convergentes façon rails : arc supérieur **jaune-citron** (`#DAD916`) et arc inférieur **bleu céruléen** (`#0E91B3`). *(Note : sur l'enseigne bois extérieure, l'arc supérieur apparaît vert-anis/citron patiné par le soleil.)*
   - **Action requise avant lancement** : demander au propriétaire le fichier vectoriel officiel (`.svg` / `.ai` / `.pdf`) ou un PNG haute résolution sur fond transparent.

---

## 3. Recherche sur le Café du Rail (Thiès, Sénégal)

### 3.1 Données recueillies en ligne (annuaires et plateformes)

> ⚠️ Toutes les données ci-dessous proviennent de résultats de recherche web et du brief. Elles constituent une base de recherche et **ne doivent pas être publiées comme confirmées** sans validation du propriétaire (section 19).

| Donnée | Valeur(s) trouvée(s) | Sources repérées | Statut |
| :--- | :--- | :--- | :--- |
| Nom | **Café du Rail** *(parfois mentionné/confondu à tort ou comme variante avec « Le Relais du Rail » sur certains sites tiers)* | Brief, `trenderz.io`, `tripinafrica.com`, `senefinder.com` | **À confirmer** (dénomination exacte) |
| Concept | Concept-store, salon de thé, restaurant et boutique/vitrine de produits locaux et artisanat ; décoration industrielle inspirée du rail | `au-senegal.com`, `senlocal.com`, `trenderz.io`, `senefinder.com` | **À confirmer** |
| Adresse | Rue Yacine Boubou (croisement Rue de Marseille, quartier **Escale Sud**, face à la Clinique La Conception ; repère OpenStreetMap `14.79579° N, -16.92735° W` pour la clinique en face) | Brief, `trenderz.io`, `senlocal.com`, `thiesinfo.com`, `esante.sn`, `mapcarta.com` | **À confirmer** (coordonnée exacte de l'entrée Café du Rail) |
| Téléphone | `+221 77 350 50 50` (`77 350 50 50`) | Brief, `thiesinfo.com`, `senlocal.com`, `foodyas.com` | **À confirmer** (et vérifier si numéro WhatsApp actif) |
| E-mail | `cafedurail@gmail.com` | Brief uniquement (non retrouvé dans les résultats web consultés) | **À confirmer** |
| Instagram | `@cafedurail` | `senlocal.com`, `pixnoy.com` | **À confirmer** (URL officielle + droits d'usage photos) |
| Facebook | Page mentionnée sous « Café du Rail Thiès » | Résultats de recherche | **À confirmer** (URL exacte) |
| Horaires | **Contradictoires** selon les sources : fermé le lundi selon `trenderz.io` ; ou ouvert en semaine 08h00–00h00 / 09h00–22h30-23h00 et week-end 09h00/10h00–21h00/23h00 selon `senefinder.com`, `senlocal.com`, `tripinafrica.com` | Annuaires divergents | **NON CONFIRMÉ — ne pas publier** |
| Événements / vie du lieu | Accueil ponctuel d'événements culturels, ateliers (ex. ateliers Wikimedia mentionnés via `pixnoy.com`) et expositions | `pixnoy.com` | **À confirmer** |

### 3.2 Pistes de carte et d'offre culinaire (non validées)

Les plateformes consultées (`foodyas.com`, `trenderz.io`, `senefinder.com`, `tripinafrica.com`, `au-senegal.com`) évoquent de manière générale :
- **Cuisine sénégalaise / africaine** : mentions de thiéboudiène, mafé, plats du jour.
- **Brasserie / cuisine italienne & grillades** : pizzas, burgers (mention ponctuelle d'un burger *Dark Vador* sur `foodyas.com`), sandwichs/paninis possibles selon brief, grillades, pâtes, salades, escalopes.
- **Brunch & salon de thé** : formules brunch du week-end, viennoiseries, cafés, thés, pâtisseries (mention d'un *Spéculoos Royal* sur `foodyas.com`), jus frais et cocktails.
- **Concept store** : produits locaux / artisanat du terroir.

**Gaps critiques sur la carte :**
- Aucun tarif vérifié en FCFA n'est disponible publiquement de façon fiable.
- Aucune liste exhaustive des plats réellement servis aujourd'hui, des ingrédients, des allergènes ou des formules de brunch n'est confirmée.
- Aucun élément sur l'histoire propre de l'établissement (date d'ouverture, fondateurs, équipe/chef, genèse du projet) n'est vérifiable publiquement sans risque d'invention.

---

## 4. Recherche historique : Thiès, le chemin de fer et le Dakar–Niger

### 4.1 Repères historiques vérifiés par recoupement documentaire

Sources consultées via recherche web : Wikipedia, `heritage.sn`, `afd.fr`, `ucad.sn`, `lesoleil.sn`, `lequotidien.sn`, `entreprises-coloniales.fr`, `allafrica.com`.

- **1885** : Inauguration de la ligne **Dakar–Saint-Louis**, première voie ferrée d'Afrique occidentale française (AOF), avec un arrêt à Thiès qui devient progressivement un nœud ferroviaire stratégique.
- **1907–1924** : Construction du tronçon **Thiès–Kayes**, permettant la jonction de l'ensemble du réseau **Dakar–Niger** (voie métrique de **1 000 mm** reliant Dakar au fleuve Niger à Koulikoro, au Mali, sur environ **1 287 km**).
- **1923** : Création des **grands ateliers centraux de Thiès** pour la révision, la réparation et la maintenance des locomotives et wagons. Ils constituent l'un des premiers grands pôles industriels d'AOF et forgent une culture ouvrière et technique majeure.
- **1934** : Thiès accueille le siège central de la compagnie du Dakar–Niger *(mentionné dans l'article de référence sur le réseau ; à contre-vérifier si mis en avant dans une chronologie détaillée)*.
- **27 septembre 1938** : Grève des cheminots à Thiès contre les conditions de travail et la vie chère, sévèrement réprimée (« tuerie / massacre de Thiès »).
- **1947–1948** : Grande grève des cheminots du Dakar–Niger (plus de cinq mois), événement fondateur de l'histoire syndicale et anticoloniale ouest-africaine, immortalisé par Ousmane Sembène dans *Les Bouts de bois de Dieu*.
- **Fin XXe – années 2000** : Déclin du trafic passagers et fret suite aux réformes et concessions successives (Transrail, Dakar-Bamako Ferroviaire).
- **Années 2020** : Travaux de réhabilitation de la gare historique de Thiès et projets de relance ferroviaire (Grands Trains du Sénégal - GTS), tandis que la région de Dakar inaugure le TER (Alstom Coradia Polyvalent).

> **Axe narratif pour le site :** « Dans une ville façonnée par le rail, le Café du Rail propose sa propre escale. » La chronologie historique de Thiès ne doit servir que d'écrin culturel et narratif ; les événements sociaux tragiques (1938) doivent être évoqués avec justesse et sobriété historique, sans esthétisation déplacée autour de la table.

### 4.2 Matériel roulant crédible pour l'expérience 3D (Dakar–Niger / Sénégal)

Pour éviter un train générique ou « jouet » sans prétendre à une reproduction d'archives non mesurée au millimètre, l'étude technique retient une silhouette historiquement ancrée sur le corridor Dakar–Niger (`worldbank.org`, `trains-europe.fr`, `derbysulzers.com`, `cfd.group`) :

- **Famille cible recommandée : Locomotive diesel-électrique Alsthom type export métrique (séries BB 1100 / BB 1200 / AD12B)** :
  - **Écartement** : Voie métrique (**1 000 mm**).
  - **Configuration** : Bo'Bo' (2 bogies moteurs à 2 essieux chacun).
  - **Gabarit indicatif type AD12B** : longueur hors tampons ~16,7–17 m, largeur ~2,77 m, puissance ~1 200 ch.
  - **Morphologie caractéristique** : caisse de type *road switcher* / capots moteurs asymétriques et ventilés, cabine de conduite surélevée à vitrages panoramiques, passerelles latérales munies de rambardes métalliques, chasse-pierres, attelage central métrique, phares frontaux, bogies détaillés avec ressorts de suspension, boîtes d'essieux et bielles/sabots de frein visibles.
  - **Alternative lourde observée** : **Alsthom CC 2400** (Co-Co, 6 essieux, ~2 200 ch, livrée vers 1965–1966 pour les trains de phosphates).
  - **Intérêt 3D** : La géométrie d'une **Alsthom BB diesel-électrique métrique** offre une silhouette immédiatement reconnaissable, des volumes mécaniques riches (grilles d'aération, rambardes, bogies articulés, phares) et une intégration chromatique naturelle avec la palette patinée du Café du Rail, tout en restant optimisable pour WebGL.

---

## 5. Audit photographique et droits d'utilisation

### 5.1 Photographies du Café du Rail
- **Statut actuel** : **0 photographie approuvée disponible localement.**
- Les plateformes tierces (`foodyas.com`, annuaires, réseaux sociaux) contiennent des visuels non libres de droits qui **ne doivent être ni aspirés ni hotlinkés** sans accord explicite (section 07.2 & 22).

### 5.2 Photographies patrimoniales de Thiès (Wikimedia Commons)
Des fichiers de la catégorie *Gare de Thiès* existent sur Wikimedia Commons avec licences vérifiées :
- `File:Thiès-La Gare (AOF).jpg` — Auteur : François-Edmond Fortier (1862–1928) — Licence : **Public Domain** (`PD-old-70` / PDM 1.0).
- `File:La gare de Thiès.jpg` — Auteur : Babacar Dioum — Licence : **CC BY-SA 4.0** (Wiki Loves Africa 2020).
- `File:Gare ferroviaire de Thiès.jpg` — Auteur : Bigfall91 — Licence : **CC BY-SA 4.0** (Wiki Loves Africa 2020).
- Autres fichiers repérés dans la catégorie (`Quai gare ferroviaire de Thiès.jpg`, `Ancien train express Dakar Bamako.jpg`) — licences à vérifier au cas par cas avant téléchargement.

**Règle d'usage :** ces images documentaires ne doivent être utilisées **que dans la section Histoire (Thiès & le rail)** avec mention exacte de l'auteur et de la licence dans `docs/assets/ASSET_CREDITS.md`, jamais pour illustrer le restaurant lui-même.

---

## 6. Liste de validation requise auprès du propriétaire

### A. Fichiers bloquants à fournir dès maintenant
1. **Logo original du Café du Rail** (format vectoriel `.svg`/`.ai`/`.pdf` si existant, ou PNG/JPG haute résolution).
2. **Photographie originale de la façade du Café du Rail** (citée en section 02).
3. **Photographies authentiques disponibles** : salle, terrasse/espaces, décoration ferroviaire, plats, pizzas, burgers, brunch, desserts, cafés/thés/jus, produits de la boutique locale (concept store).

### B. Informations commerciales à confirmer (pour `src/config/business.ts` ou équivalent)
- [ ] Nom commercial exact affiché (`Le Café du Rail` vs `Café du Rail`).
- [ ] Adresse exacte + point GPS / lien Google Maps vérifié.
- [ ] Numéro de téléphone principal et numéro WhatsApp dédié aux réservations/commandes (`+221 77 350 50 50` ?).
- [ ] Adresse e-mail officielle (`cafedurail@gmail.com` ?).
- [ ] Liens officiels Instagram (`@cafedurail` ?), Facebook, TikTok / Tripadvisor s'ils existent.
- [ ] Horaires d'ouverture exacts jour par jour (en particulier lundi et week-end).
- [ ] Services confirmés : sur place, à emporter, livraison propre, privatisation/événements, brunch (quels jours/heures ?), wifi.
- [ ] **Carte officielle complète** : catégories exactes, noms des plats, descriptions, ingrédients/allergènes, **prix exacts en FCFA**, disponibilité.
- [ ] **Boutique locale (Concept Store)** : liste réelle des produits, origine/artisans, mode de demande (WhatsApp / sur place, sans e-commerce fictif).
- [ ] **Histoire du Café du Rail** : année d'ouverture, fondateurs/équipe (si souhaité public), genèse du concept ferroviaire.
- [ ] **Règles de réservation & administration** :
  - Canal souhaité : transmission directe WhatsApp, stockage back-office sécurisé + e-mail/WhatsApp, ou les deux ?
  - Besoin d'un back-office léger dès la V1 pour gérer carte, prix, suggestions du moment et réservations ?
  - Langues souhaitées dès la V1 : Français complet + Anglais ?

---

## 7. Recommandation d'architecture technique (adaptée aux 4,77 Go libres)

Avant validation finale de la stack (Phases E–F) :
- **Principe de sobriété disque** : privilégier une application **Next.js (TypeScript)** ou **Vite + React (TypeScript)** installée via **`pnpm`** (cache efficace, empreinte disque minimale).
  - Si un **back-office authentifié + formulaire de réservation serveur + API sécurisée + SEO SSR/SSG** sont requis dès la V1 : **Next.js (App Router, TypeScript)** + stockage léger local/SQLite (ou Postgres/LibSQL selon hébergement) + **Three.js** chargé dynamiquement (`dynamic import`, sans bloat lourd).
  - À noter sur Three.js : préférer **`three` pur (en module isolé encapsulé dans un composant React)** plutôt que `@react-three/fiber` + `@react-three/drei` si la compatibilité React 19 / poids du bundle et espace disque posent contrainte — `three` seul pèse nettement moins sur disque et donne un contrôle direct sur la boucle de rendu, la courbe de Bézier, le lazy-loading et le nettoyage mémoire GPU (`dispose()`).
