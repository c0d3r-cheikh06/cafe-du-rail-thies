# Le Café du Rail — Thiès, Sénégal

> **« Une escale, mille saveurs. »**  
> Expérience numérique officielle (V1) pour le restaurant, café, salon de thé et concept store **Le Café du Rail**, situé Rue Yacine Boubou (quartier Escale Sud), face à la Clinique La Conception à Thiès.

---

## Architecture & Philosophie du Projet

- **Respect absolu de l'identité réelle** : palette et matières extraites directement de la façade réelle (`#3B5257` bleu pétrole, `#826544` bois naturel, `#2C2624` carrelage charbon) et du logo original (`#198AA1` turquoise, `#0E91B3` céruléen, `#DAD916` signal citron, `#4E7A78` anneau pinceau).
- **Expérience ferroviaire 3D réaliste (`Three.js`)** : locomotive diesel-électrique métrique inspirée des séries Alsthom (BB 1100 / AD12B) sur voie métrique `1 000 mm` ballastée (traverses en `InstancedMesh`, selles métalliques, rails profilés, bogies articulés sur la courbure, 4 essieux rotatifs synchronisés au défilement et chorégraphie caméra). Chargement différé non bloquant et mise en veille GPU sur les sections gastronomiques.
- **Intégrité documentaire stricte** : aucun plat, tarif en FCFA, horaire contradictoire, avis ou fausse photographie culinaire n'est inventé. Toutes les données commerciales sont centralisées et typées avec statut de vérification pour intégration immédiate dès validation propriétaire.
- **Réservation WhatsApp V1** : formulaire « Billet d'Escale » validé côté client avec anti-spam honeypot, aperçu temps réel du message et mention claire que la table n'est confirmée qu'après réponse du restaurant.

---

## Arborescence

```text
├── docs/
│   ├── assets/ASSET_CREDITS.md         # Inventaire, licences et brief photo sur place
│   ├── creative/
│   │   ├── ART_DIRECTION.md            # Exploration de 3 pistes & choix « Carnet d'Escale »
│   │   ├── BRAND_GUIDELINES.md         # Logo, règles de préservation, palette & typographie
│   │   ├── DESIGN_SYSTEM.md            # Tokens WCAG, échelles, grilles et artefacts
│   │   ├── MOTION_GUIDELINES.md        # Langage cinétique & prefers-reduced-motion
│   │   └── RAILWAY_EXPERIENCE.md       # Spécification 3D locomotive Alsthom & voie métrique
│   ├── operations/DEPLOYMENT.md        # Pré-requis et consignes de mise en production
│   ├── product/
│   │   ├── CONTENT_STRUCTURE.md        # Parcours A–I & architecture i18n
│   │   └── MENU_CONTENT.md             # Schéma évolutif de la carte & suggestions expirables
│   ├── research/RESEARCH.md            # Audit environnement, recherche locale & histoire de Thiès
│   ├── security/SECURITY.md            # Durcissement V1 & architecture future du back-office
│   └── testing/TEST_REPORT.md          # Compte-rendu réel de build & audit Chrome WebGL
├── public/assets/                      # Logo référence, icônes, cadrages façade & archive Fortier
├── references/                         # Fichiers de référence originaux fournis
├── src/
│   ├── components/                     # Sections éditoriales A–I, Navbar, Lightbox, Billet WhatsApp
│   ├── data/                           # business.ts, menu.ts, boutique.ts, history.ts (prêts CMS/API)
│   ├── i18n/                           # Dictionnaires centralisés (fr actif, en prêt)
│   ├── railway/                        # Moteur Three.js modulaire (textures, locomotive, voie, contrôleur)
│   └── styles/cafe-du-rail.css         # Design System complet sans framework CSS lourd
├── KNOWN_ISSUES.md                     # Limites connues et éléments en attente du propriétaire
└── package.json
```

---

## Commandes locales

```powershell
pnpm install
pnpm run typecheck
pnpm run build
pnpm run preview
```
