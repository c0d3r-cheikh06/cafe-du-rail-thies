# Étape A — Audit Critique de la Version 1 (`REDESIGN_AUDIT.md`)

> Examen visuel et architectural fondé directement sur les captures Chrome de la Version 1 (`01_intro_desktop.png` à `12_reservation_mobile.png`) et sur l'audit des modules `src/railway/` et `src/components/`.

---

## 1. Bilan global de la V1

La Version 1 a posé des bases fonctionnelles et documentaires solides (palette fidèle aux photos, logo préservé, réservation WhatsApp opérationnelle, i18n structuré, 0 erreur JS). Toutefois, l'inspection des captures réelles met en évidence **cinq faiblesses majeures** qui empêchent le site d'atteindre le statut d'expérience signature.

---

## 2. Analyse détaillée des imperfections observées

### 2.1 Locomotive 3D trop schématique (`locomotive.ts`, `textures.ts`)
- **Constat visuel (`02_hero_desktop.png`, `04_histoire_train_travelling.png`)** :
  - Les capots et la cabine (`createBeveledHood`) apparaissent comme des prismes géométriques trop uniformes, donnant encore une sensation de bloc simplifié.
  - Les vitrages (`matGlass`) paraissent presque noirs et opaques sur fond sombre, sans transparence réelle ni reflets de montants/essuie-glaces/cabine intérieure.
  - Le châssis et les bogies manquent de relief éclairé : les ressorts, sabots de frein, cylindres pneumatiques, réservoirs, mains courantes d'accès cabine et échelons se perdent dans une ombre uniforme.
  - L'aspect de surface (peinture bleu pétrole uniforme sans modulation de normal/roughness ni jeu spéculaire réel entre tôle peinte, acier brossé, caoutchouc et laiton) manque de crédibilité matérielle.

### 2.2 Rupture de continuité ferroviaire (`App.tsx`, `RailwayStage.tsx`)
- **Constat visuel (`03_escale`, `05_carte`, `07_reservation`, `08_contact`, `11_carte_mobile`)** :
  - La scène 3D n'est visible qu'à l'Accueil et dans la fenêtre médiane de l'Histoire.
  - Dès `scrollProgress >= 0.56`, `App.tsx` désactive le rendu (`trainActive = false`) et les sections opaques recouvrent intégralement la toile WebGL.
  - Le visiteur perd complètement le fil conducteur du voyage ferroviaire pendant la consultation de la Carte, du Concept Store, de la Galerie, de la Réservation et du Contact.
  - Il n'existe aucun véritable **Terminus** physique en 3D où le convoi ralentit et s'immobilise devant une gare Café du Rail.

### 2.3 Environnement ferroviaire isolé (`track.ts`)
- **Constat visuel (`02_hero_desktop.png`, `09_hero_tablet.png`)** :
  - La voie ballastée repose sur un plan sombre homogène noyé dans le brouillard, sans repères architecturaux ni atmosphère sénégalaise (ciel crépusculaire nuancé de Thiès, poteaux télégraphiques/caténaires rythmés, lanternes de quai chaudes, bornes kilométriques, et gare Terminus en fin de ligne).

### 2.4 Compositions prévisibles et répétition des photographies
- **Constat visuel (`02`, `03`, `06`, `08`, `10`)** :
  - Structure répétitive d'une section à l'autre : badge pilule en haut, grand titre serif, chapeau, puis grille 2 colonnes ou blocs arrondis.
  - La même photographie de façade (`facade-architectural.webp`) est utilisée dans l'Accueil, la Galerie et la fiche Contact ; le détail `facade-concept-store.webp` est réutilisé entre Boutique et Galerie.
  - Sur mobile (`10_hero_mobile.png`), le texte du Hero se superpose directement au flanc de la locomotive faute de composition pensée autour d'une voie réservée au train.

### 2.5 Typographie et langage de mouvement encore timides
- L'association `Cormorant Garamond + Plus Jakarta Sans` reste trop sage et conventionnelle pour porter à la fois l'âme ferroviaire, l'artisanat du bois et la chaleur gastronomique sénégalaise.
- Les sections apparaissent de manière statique sans chorégraphie de révélation progressive ni transitions architecturales liées à l'avancement du train.

---

## 3. Objectifs directeurs de la Version 2

1. **Reconstruire une locomotive Alsthom métrique crédible et fouillée** (capots à chanfreins multiples, persiennes en relief profond, ventilateurs de toiture à pales visibles, vitrages avec cabine éclairée et essuie-glaces, bogies Bo'Bo' détaillés avec cylindres de frein/biellettes/ressorts, marchepieds ajourés, feux chauds réalistes, normal/roughness maps procédurales contrastées et éclairage multi-plans lisible sur fonds sombres comme lumineux).
2. **Garantir la présence continue du train de `0 %` à `100 %`** sur ordinateur comme sur mobile via une **trajectoire 3D unique** culminant dans un **Terminus 3D « Le Café du Rail — Thiès »** avec freinage progressif et arrêt réel des roues devant le heurtoir.
3. **Orchestrer chaque section autour de la voie du train** (fenêtres scéniques latérales, diagonales, bandes panoramiques et dégagements dédiés), sans jamais masquer les textes ni recourir au glassmorphism généralisé, et sans répéter inutilement les photographies.
4. **Refondre la typographie et le motion design** avec des familles plus expressives et un système d'animations narratives maîtrisées respectant `prefers-reduced-motion`.
