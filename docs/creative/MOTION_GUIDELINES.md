# Phase C.3 — Langage d'Animation (*Motion Guidelines*)

> Principes cinétiques dérivés de l'inertie ferroviaire : **démarrage progressif, glisse fluide, freinage amorti** — jamais de rebond enfantin ni d'effet générique identique partout.

---

## 1. Trois niveaux de mouvement

### Niveau 1 — Micro-interactions tactiles (`140ms – 240ms`)
- **Boutons « aiguillage »** : translation horizontale de `4px` de l'icône flèche/rail et inversion de filet en `cubic-bezier(0.22, 1, 0.36, 1)`.
- **Onglets de la Carte** : indicateur actif « patin de rail » glissant horizontalement avec transition CSS fluide.
- **Champs du Billet de Réservation** : soulignement dynamique cuivre/turquoise au focus clavier (`:focus-visible` toujours nettement visible).

### Niveau 2 — Transitions d'interface & éditoriales (`350ms – 650ms`)
- **Révélation de titres** : masquage `clip-path` vertical ascendant par ligne (évocation d'un panneau mécanique de gare qui se dévoile).
- **Photographies & cadres architecturaux** : léger décalage parallaxe maîtrisé (`±18px` max sur desktop, désactivé sur mobile si coûteux) + révélation douce sans flou excessif.
- **Ouverture de la Lightbox Galerie** : agrandissement centré fluide avec assombrissement progressif et support `Escape` / flèches clavier.

### Niveau 3 — Scènes narratives & ouverture cinématographique
1. **Séquence d'ouverture (« L'Arrivée en Gare » — durée totale ~2,8s, ignorable à tout instant)** :
   - `0.0s` : Ambiance crépuscule pétrole (`#13292D`), faisceau de phare horizontal discret traversant la scène.
   - `0.3s` : Apparition centrée du **médaillon logo officiel Café du Rail** avec respiration lumineuse sur l'anneau.
   - `0.9s` : Dévoilement du double filet ferroviaire et de l'accroche : *« Thiès · Une escale, mille saveurs. »*
   - `1.9s` : Transition rideau vers l'accueil immersif où la locomotive 3D poursuit déjà son approche sur les rails.
   - **Garde-fous stricts** :
     - Bouton **« Accéder directement au site »** visible immédiatement dès `t = 0s` et atteignable au clavier.
     - Mémorisation via `sessionStorage` / `localStorage` (`cafe_du_rail_intro_seen`) avec possibilité de rejouer l'ouverture depuis le pied de page.
     - Désactivation automatique de la séquence longue si `prefers-reduced-motion: reduce` est actif.
2. **Synchronisation Scroll ↔ Locomotive 3D** :
   - Lissage inertiel (`lerp` amorti indépendant du framerate via `deltaTime`) entre la position de défilement réelle et la progression `t ∈ [0, 1]` le long de la spline 3D.
   - Aucune téléportation : la locomotive garde une vitesse cohérente avec la rotation exacte de ses roues (`angle += distance / wheelRadius`).

---

## 2. Courbes d'accélération officielles

- `--ease-locomotive-glide` : `cubic-bezier(0.22, 1, 0.36, 1)` (décélération douce de freinage en gare)
- `--ease-switch-snap` : `cubic-bezier(0.32, 0.72, 0, 1)` (bascule nette d'aiguillage UI)
- `--ease-curtain` : `cubic-bezier(0.65, 0, 0.35, 1)` (transition d'ouverture/section)

---

## 3. Accessibilité & performance (`prefers-reduced-motion`)

- Si `@media (prefers-reduced-motion: reduce)` :
  - L'introduction animée est contournée (accès direct à l'accueil).
  - Les révélations au scroll apparaissent immédiatement à opacité `1`.
  - La scène 3D affiche un plan fixe élégant de la locomotive en gare (sans déplacement continu ni oscillation caméra) ou son rendu fallback haute netteté.
- Toutes les animations CSS reposent exclusivement sur `transform`, `opacity` et `clip-path` (aucune animation de `width`, `height`, `top` ou `margin` provoquant du *layout shift* CLS).
