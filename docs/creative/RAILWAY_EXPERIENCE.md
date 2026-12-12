# Phase D — Conception de l'Expérience Ferroviaire 3D (*Railway Experience*)

> Document d'architecture artistique et technique de la scène 3D du **Café du Rail**.  
> Objectif : une **locomotive diesel-électrique réaliste ancrée dans le patrimoine sénégalais** circulant sur une véritable voie métrique ballastée, synchronisée au parcours narratif sans jamais gêner la lecture ou la réservation.

---

## 1. Choix du modèle de référence : Locomotive Alsthom métrique (type BB 1100 / AD12B)

Suite à la recherche documentaire (`RESEARCH.md` section 4.2), la locomotive est inspirée des séries **diesel-électriques Alsthom à voie métrique (1 000 mm)** exploitées sur le réseau **Dakar–Niger** via **Thiès** (type **BB 1100 / BB 1200 / AD12B**).

*Note de rigueur :* il s'agit d'une interprétation fidèle de l'architecture mécanique réelle de cette famille de locomotives tropicalisées (*cabine haute panoramique, capots ventilés, passerelles à rambardes latérales, deux bogies Bo'Bo' à deux essieux*), sans prétendre être un scan industriel au millimètre près.

### 1.1 Inventaire des sous-ensembles modélisés (architecture procédurale Three.js haute précision)

Pourquoi une **modélisation procédurale modulaire optimisée en TypeScript + Three.js pur** plutôt qu'un lourd `.glb` externe ?
1. **Contrainte disque (`4,77 Go` libres)** : zéro fichier `.glb` de 20–50 Mo ni textures 4K lourdes ; le moteur géométrique + textures canvas procédurales pèsent **< 60 Ko** compilés et démarrent en < 100 ms après lazy-load.
2. **Contrôle mécanique total** : chaque essieu, boudin de roue, bielles/sabots de frein, bogie pivotant et faisceau de phare est adressable individuellement en temps réel (rotation des 8 roues strictement proportionnelle à la distance parcourue sur la courbe de Bézier, orientation tangente de la caisse).
3. **Matériaux PBR calibrés sur la marque** : caisse patinée **bleu pétrole Café du Rail** (`#244952`), liseré de sécurité **citron signal** (`#DAD916`) et bande **turquoise** (`#198AA1`), châssis acier sombre (`#1C2022`), passerelles caillebotis acier brossé, rambardes tubulaires laiton/acier, vitres teintées réfléchissantes (`MeshPhysicalMaterial` ou `Standard` optimisé).

### Détail des sous-ensembles modélisés (V2 haute précision — `src/railway/locomotive.ts` & `textures.ts`)
1. **Châssis principal & longerons** : poutre centrale acier épaisse, tabliers latéraux antidérapants texturés (`catwalkBump`), chasse-pierres avant/arrière inclinés en V, tampons et attelage central métrique avec flexibles de frein pendantes rouges et noires.
2. **Deux bogies Bo'Bo' articulés (`sculpted sideframes`)** : longerons arqués sculptés, ressorts hélicoïdaux de suspension primaire, amortisseurs hydrauliques turquoise/chrome, boîtes d'essieux, sabots de frein et sablières.
3. **Huit roues ferroviaires profilées (`4 essieux`)** : profil tourné par `LatheGeometry` (table de roulement conique + boudin intérieur usiné reposant sur `railTopY = 0.30`), **rotatives en synchronisation exacte** (`Δθ = Δs / r`).
4. **Caisse moteur à épaules courbes (`createCurvedHoodGeo`)** : longs et courts capots extrudés avec chanfreins arrondis (abandon des blocs plats V1), 6 paires de portes de maintenance encadrées au-dessus du liseré citron (zéro *Z-fighting*) avec charnières et poignées chromées.
5. **Grilles de ventilation latérales & ventilateurs de toiture** : persiennes inclinées en 3D et **2 ventilateurs de toiture rotatifs** (`coolingFans[]`) dont la vitesse s'ajuste à la marche et ralentit au Terminus.
6. **Cabine de conduite vitrée & détaillée** : vitrages physiques semi-transparents (`matGlass`) avec montants, essuie-glaces, toit arqué et pupitre de conduite intérieur éclairé visible par transparence, ainsi que trompes de toit bi-ton et plaques frontales **`BB 1104`**.
7. **Texturation PBR procédurale différenciée (`textures.ts`)** : cartes `hullBump` + `hullRoughness` (distinction nette entre tôle peinte pétrole `#244952`, acier nu brossé, verre et caoutchouc mat).
8. **Rambardes et marchepieds** : tubes continus ceinturant les passerelles avec touches haute visibilité citron `#DAD916` et escaliers métalliques aux angles.
9. **Phares & feux de signalisation** : projecteurs doubles en nez + fanaux bas à optiques vitrées et cône volumétrique subtil s'atténuant à l'arrivée en gare.
10. **Plaques latérales `LE CAFÉ DU RAIL`** : cartouches laiton/pétrole montés sur les flancs de cabine.

---

## 2. La voie ferrée métrique (1 000 mm), paysage & Terminus 3D (`src/railway/track.ts`)

- **Lit de ballast trapézoïdal & ciel crépusculaire sahélien** : gravier de latérite texturé procéduralement et dôme atmosphérique `ShaderMaterial`.
- **320 traverses bois patinées & 640 selles/attaches (`InstancedMesh`)** : légère variation organique de teinte et d'angle le long d'une spline `CatmullRomCurve3` de `170+` unités.
- **Double file de rails en I & poteaux télégraphiques** : champignon acier brillant + patin sombre, caténaire télégraphique, lanternes chaudes et silhouettes d'acacias sahéliens à couronnes étagées.
- **Borne kilométrique `THIÈS · ATELIERS & GARE · KM 70`** à `u = 0.45`.
- **Terminus architectural 3D `LE CAFÉ DU RAIL` (`terminusU = 0.895`)** : quai surélevé côté `-X` muni d'une bordure tactile jaune, poteaux bleu pétrole, claustra de bois à `15` lames en clin d'œil à la façade réelle, lanternes suspendues, grande enseigne rétroéclairée `LE CAFÉ DU RAIL · TERMINUS · RUE YACINE BOUBOU · THIÈS` et **heurtoir rouge/jaune** en fin de voie devant lequel la locomotive vient s'immobiliser.

---

## 3. Chorégraphie caméra continue & synchronisation (`0 % → 100 %`)

La scène WebGL reste **permanente, visible et synchronisée de l'Accueil jusqu'au Terminus** grâce aux couloirs ouverts alternés sur desktop (`>= 980 px`) et aux baies panoramiques / `setViewOffset` sur portrait & mobile (`< 980 px`) :

| Progression (`p`) | Acte / Station | Chorégraphie caméra 3D (Desktop / Mobile) | Rôle narratif |
| :---: | :--- | :--- | :--- |
| **`0.00`** | **Accueil** | Contre-plongée 3/4 avant (`targetRightShift: +3.6` desktop ; `viewYOffset: -0.27` mobile sous les boutons). | Ouverture spectaculaire et immédiate. |
| **`0.18`** | **L'Escale** | Voie ouverte droite (`targetRightShift: +4.5` ; `viewYOffset: +0.08` mobile). | Accompagne la façade réelle sans la masquer. |
| **`0.35`** | **Histoire** | Grand travelling latéral plein profil devant `KM 70` (`distAhead: 2.2`). | Met en valeur bogies, portes et vitrage cabine. |
| **`0.52`** | **La Carte** | Dégagement dans la voie gauche (`targetRightShift: -4.1`) face au feuillet culinaire droit (`64 %`). | Garde le train présent pendant la lecture du menu. |
| **`0.66`** | **Boutique** | Travelling 3/4 arrière doré dans la voie droite (`distAhead: -11.5`, `targetRightShift: +3.8`). | Révèle l'arrière du capot et la lumière chaude du bois. |
| **`0.78`** | **Galerie** | Plongée panoramique diagonale large (`distAhead: -9.8`). | Transition fluide sous la mosaïque photo. |
| **`0.89`** | **Réservation** | Ralentissement en voie gauche (`targetRightShift: -3.9`) en approche de gare. | Accompagne la saisie du billet WhatsApp. |
| **`1.00`** | **Terminus** | Freinage progressif et arrêt complet devant l'enseigne 3D `LE CAFÉ DU RAIL` et le heurtoir (`targetRightShift: +8.2`, `targetTanShift: 2.2`). | Conclusion visuelle mémorable du voyage. |

---

## 4. Optimisation, budgets & dégradation gracieuse

- **Technologie retenue** : **`three` pur (module lazy-loadé via `import()`)** plutôt que React Three Fiber.
  - Raison : empreinte disque réduite, zéro conflit de version React, contrôle fin du `PixelRatio` (plafonné à `1.75` sur desktop, `1.25` sur mobile), `InstancedMesh` pour traverses/attaches, et nettoyage complet `geometry.dispose()` / `material.dispose()` / `renderer.dispose()`.
- **Chargement non bloquant** : le HTML/CSS critique, le logo, la façade, les boutons *Carte* et *Réserver* sont interactifs **immédiatement** avant même l'initialisation WebGL.
- **Adaptation mobile (< 768 px)** :
  - Désactivation des ombres temps réel coûteuses (`shadowMap` remplacé par ombre de contact légère sous caisse).
  - Réduction du nombre d'instances de traverses et de la résolution de `CanvasTexture`.
  - Cadrage centré en bande panoramique basse ou en-tête dédié ne recouvrant aucun texte ni bouton tactile.
- **Fallback sans WebGL ou `prefers-reduced-motion`** :
  - Détection propre de la disponibilité du contexte WebGL (`canvas.getContext('webgl2') || canvas.getContext('webgl')`).
  - En cas d'échec ou d'erreur GPU (`webglcontextlost`), affichage d'une **composition vectorielle/atmosphérique statique de gare & rail** cohérente avec la palette, sans écran blanc ni erreur console bloquante.
- **Audio** : aucun son déclenché automatiquement sans interaction explicite.
