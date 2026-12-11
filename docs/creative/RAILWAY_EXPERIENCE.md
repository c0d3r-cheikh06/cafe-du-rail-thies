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

### Détail des 14 composants de la locomotive
1. **Châssis principal & longerons** : poutre centrale acier épaisse, tabliers latéraux antidérapants, chasse-pierres avant/arrière inclinés, tampons et attelage central métrique avec manille.
2. **Deux bogies Bo'Bo' articulés** : châssis de bogie moulé, ressorts hélicoïdaux de suspension primaire, boîtes d'essieux proéminentes, timonerie de frein.
3. **Huit roues ferroviaires profilées (`4 essieux`)** : table de roulement conique + boudin intérieur réaliste en acier usiné métallique, **rotatives en synchronisation exacte** (`Δθ = Δs / r`).
4. **Caisse moteur avant & arrière (type *road switcher*)** : tôles à chanfreins supérieurs, portes de visite en relief, trappes de toiture et grille de ventilateur de refroidissement circulaire avec pales.
5. **Grilles de ventilation latérales** : séries de persiennes/lamelles métalliques en relief (pas une simple boîte plate).
6. **Cabine de conduite surélevée** : pare-brise frontal double avec montants, visière pare-soleil métallique, fenêtres latérales vitrées, pupitre intérieur suggéré visible par transparence, avertisseur sonore (trompe bi-ton) en toiture.
7. **Échappement & lanterneau de toiture** : cheminée d'échappement profilée et coffre résistances de freinage.
8. **Rambardes et mains courantes** : tubes continus ceinturant les passerelles avant/arrière et montants verticaux jusqu'à la cabine, avec touches haute visibilité citron/jaune aux extrémités d'emmarchement.
9. **Marchepieds d'accès** : 4 escaliers métalliques ajourés aux angles du tablier.
10. **Phares & feux de signalisation** : projecteur frontal central en toiture/nez + deux fanaux bas à optiques vitrées et halo volumétrique subtil (atténué pour ne jamais éblouir le texte).
11. **Équipements sous châssis** : réservoir à carburant central cylindrique/rectangulaire, coffres à batteries et réservoirs d'air comprimé cylindriques.
12. **Plaque d'identification latérale** : cartouche en laiton/pétrole sur flanc de cabine.

---

## 2. La voie ferrée métrique (1 000 mm) & environnement

La locomotive ne flotte jamais dans le vide ni sur deux traits plats :
- **Lit de ballast trapézoïdal** : profil de gravier texturé procéduralement (bruit minéral chaud/gris-terre de Thiès), assurant l'ancrage visuel au sol.
- **Traverses en bois/béton patinées** (`InstancedMesh` pour un seul *draw call* GPU !) : espacées régulièrement le long de la courbe 3D, orientées perpendiculairement à la tangente de la voie.
- **Selles & attaches métalliques** : fixations sombres reliant chaque rail aux traverses (`InstancedMesh`).
- **Deux rails profilés en acier** : extrudés continûment le long de la même `CatmullRomCurve3` que la trajectoire du train, avec face supérieure brillante reflétant la lumière rasante.
- **Signalétique de gare & borne de quai** : un poteau de signal ferroviaire stylisé et une borne « THIÈS · ESCALE » ponctuent le passage sans encombrer l'écran.
- **Ombres de contact** : plan d'ombre douce sous le châssis + ombres portées directionnelles activées sur desktop.

---

## 3. Chorégraphie caméra & synchronisation avec le défilement (`Scroll -> Spline`)

La scène WebGL fixe occupe un calque d'arrière-plan/scène contrôlé (`z-index` maîtrisé) dont la composition libère **explicitement les zones de lecture et d'action** :

| Progression de page (`p`) | Section | Angle & mouvement du train / caméra | Priorité visuelle |
| :---: | :--- | :--- | :--- |
| `0.00 – 0.16` | **Accueil Immersif** | **Approche trois-quarts avant** depuis le lointain sur voie courbe ; la locomotive s'avance vers le bord droit/bas en gardant toute la moitié gauche dégagée pour le titre, le logo et les CTA. | Logo, Accroche, Menu & Réserver |
| `0.16 – 0.34` | **L'Escale** | **Glissement latéral bas & éloignement doux** : la caméra s'élève légèrement, la voie ferrée file en bordure basse/droite pendant que la façade et le concept store occupent l'espace. | Atmosphère du lieu & 4 pôles |
| `0.34 – 0.56` | **L'Histoire (Thiès & Rail)** | **Travelling latéral cinématographique** : la locomotive passe plein profil devant la signalétique de quai et accompagne la chronologie `1885 → 1923 → 1947 → 2020s`. | Récit historique vérifié |
| `0.56 – 0.84` | **La Carte, Boutique, Galerie** | **Effacement progressif hors champ / mise en pause GPU** : le train poursuit sa courbe vers l'horizon et la toile passe en veille légère (`opacity` réduite puis pause de rendu hors viewport actif) afin de laisser **100 % de la scène à la gastronomie**. | Lisibilité absolue des plats, prix & photos |
| `0.84 – 1.00` | **Réservation & Contact** | **Arrêt apaisé en bout de quai** (ou discret rappel visuel en pied de page) sans jamais chevaucher le formulaire WhatsApp ni la carte. | Conversion & itinéraire |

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
