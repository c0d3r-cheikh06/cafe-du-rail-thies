# Phase C.3 — Langage d'Animation (*Motion Guidelines*)

> Principes cinétiques dérivés de l'inertie ferroviaire : **démarrage progressif, glisse fluide, freinage amorti** — jamais de rebond enfantin ni d'effet générique identique partout.

---

## 1. Trois niveaux de mouvement

### Niveau 1 — Micro-interactions tactiles (`140ms – 240ms`)
- **Boutons « aiguillage »** : translation horizontale de `4px` de l'icône flèche/rail et inversion de filet en `cubic-bezier(0.22, 1, 0.36, 1)`.
- **Onglets de la Carte** : indicateur actif « patin de rail » glissant horizontalement avec transition CSS fluide.
- **Champs du Billet de Réservation** : soulignement dynamique cuivre/turquoise au focus clavier (`:focus-visible` toujours nettement visible).

### Niveau 2 — Transitions d'interface & éditoriales (`350ms – 1100ms`)
- **Tracé ferroviaire au défilement (`RailDivider` + `useScrollReveal`)** : dessin vectoriel progressif des rails (`stroke-dashoffset` SVG) et apparition verticale douce des feuillets éditoriaux via `IntersectionObserver`.
- **Photographies & cadres architecturaux** : léger agrandissement contrôlé au survol (`scale(1.04)`) dans la galerie sans décalage de mise en page.
- **Ouverture de la Lightbox Galerie** : affichage centré haute contraste avec support `Escape` et flèches clavier gauche/droite.

### Niveau 3 — Scènes narratives, rails SVG & voyage 3D continu (`0 % → 100 %`)
1. **Séquence d'ouverture (`IntroCurtain`)** :
   - Faisceau lumineux glissant, **double courbe ferroviaire SVG dessinée dynamiquement**, révélation centrée du médaillon Café du Rail et du titre **Fraunces** *« Bienvenue au Café du Rail »*.
   - **Garde-fous stricts** : bouton **« Accéder directement au site »** accessible dès `t = 0s`, mémorisation dans `localStorage` (`cafe_du_rail_intro_seen_v2`), possibilité de rejouer depuis le pied de page (`Relancer l'ouverture`), et contournement automatique si `prefers-reduced-motion: reduce`.
2. **Synchronisation continue Scroll ↔ Locomotive ↔ Caméra (`RailwayController`)** :
   - Lissage inertiel continu indépendant du rafraîchissement (`exp(-7.5 * dt)`, `dt` borné à `0.18s`) évitant tout saut après changement rapide de position ou de taille de document (`ResizeObserver`).
   - **Freinage quadratique au Terminus (`mapScrollToTrackU`)** : progression linéaire de `u = 0.16` jusqu'à l'approche `0.85`, puis décélération douce `(1 - (1 - t)^2.4)` jusqu'à l'arrêt complet (`terminusU = 0.895`) devant le heurtoir, accompagnée d'une mise en veille douce des phares et d'un ralentissement des ventilateurs de toiture.
   - **Continuité mobile par décalage optique (`setViewOffset`)** : lissage *smoothstep* du centre optique vertical sur `< 980 px` permettant à la locomotive de passer du tiers inférieur en Hero (`-0.27`) aux fenêtres scéniques supérieures des sections suivantes (`+0.08`..`+0.25`) sans incliner l'horizon ni quitter l'écran.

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
