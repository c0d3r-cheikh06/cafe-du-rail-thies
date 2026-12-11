# Rapport de Tests & Contrôle Qualité (`TEST_REPORT.md`)

> Tous les résultats consignés ci-dessous correspondent exclusivement aux vérifications réellement exécutées après la dernière modification du code (`2026-12-11`).

---

## 1. Vérification TypeScript & Build de production

- **Commandes exécutées** : `pnpm run typecheck` (`tsc --noEmit`) puis `pnpm run build` (`tsc -b && vite build`).
- **Résultat** : **Succès** (code de sortie `0`, `1736` modules transformés, `8.59s`).
- **Poids observés dans `dist/`** :
  - `index.html` : `2.40 kB` (`1.05 kB` gzip)
  - `index-*.css` : `36.97 kB` (`7.81 kB` gzip)
  - `vendor-react-*.js` : `11.88 kB` (`4.20 kB` gzip)
  - `index-*.js` : `284.74 kB` (`88.29 kB` gzip)
  - `RailwayController-*.js` *(chargé de façon différée)* : `19.34 kB` (`7.03 kB` gzip)
  - `vendor-three-*.js` *(chargé de façon différée)* : `532.37 kB` (`138.81 kB` gzip)
  - Polices locales `latin` uniquement (`Cormorant Garamond`, `Plus Jakarta Sans`, `JetBrains Mono`) servies sans appel tiers.

---

## 2. Contrôle visuel & fonctionnel sous navigateur réel (Chrome Headless + WebGL)

Exécution du script automatisé `visual_audit.py` via Chrome DevTools Protocol (`Google Chrome`, rendu WebGL `ANGLE/SwiftShader`) sur le build `dist/` servi en local :

### 2.1 Scénarios & assertions exécutés
| Contrôle | Résultat observé |
| :--- | :--- |
| Séquence d'ouverture (`IntroCurtain`) & bouton d'accès direct | Affichée puis fermée proprement au clic sur `.intro-curtain__skip` (`01_intro_desktop.png`). |
| Scène 3D locomotive Alsthom métrique + voie ballastée | Contexte WebGL initialisé (`1425 × 900`), locomotive, bogies, rails, traverses, ballast et borne `THIÈS` rendus en Hero (`02_hero_desktop.png`) et lors du travelling dans `#histoire` (`04_histoire_train_travelling.png`). |
| Contraste en-tête fixe au défilement | En-tête solide `#13292D` vérifié sur fond ivoire (`03_escale_desktop.png`, `05_carte_desktop.png`, `11_carte_mobile.png`) après correction de `overflow-x: clip` et suppression du délai de transparence. |
| Navigation interactive de La Carte (`#carte`) | Clic sur `VOIE D` (`#tab-pizzas-burgers-bistro`) : titre de panneau mis à jour vers `Pizzas, Burgers & Bistro` (`05_carte_desktop.png`). |
| Lightbox Galerie (`#galerie`) | Ouverture au clic sur la première vignette, affichage plein écran avec légende et fermeture fonctionnelle (`06_lightbox_desktop.png`). |
| Formulaire de réservation WhatsApp (`#reservation`) | Saisie des champs (`Moussa Ndiaye`, `+221 77 123 45 67`, `4` convives, précision) -> aperçu du message WhatsApp généré en direct (`Reservation live preview ok: True`) et mention explicite de demande soumise à confirmation (`07_reservation_desktop.png`). |
| Intégrité des médias (`<img>`) | `11` images vérifiées dans le DOM, `0` image cassée (`brokenImgs: []`). |
| Erreurs JS / Exceptions runtime | `0` exception `Runtime.exceptionThrown` ; uniquement `4` avertissements SwiftShader logiciels `GL Driver Message: GPU stall due to ReadPixels` provoqués par la capture `Page.captureScreenshot`. |

### 2.2 Tests multi-écrans & débordement horizontal

| Gabarit testé | Résolution | Débordement horizontal (`scrollWidth > innerWidth`) |
| :--- | :---: | :---: |
| Desktop | `1440 × 900` | `false` (`scrollWidth: 1425`) |
| Tablette | `834 × 1194` | `false` |
| Mobile | `390 × 844` | `false` |

---

## 3. Points non mesurés en conditions réseau réel (transparence)

- **Core Web Vitals terrain (LCP, INP, CLS sur connexion mobile 3G/4G au Sénégal)** : non mesurés via Lighthouse réseau réel dans cet environnement local sans connexion mobile réelle ; l'architecture (images WebP `< 210 Ko`, polices locales, Three.js lazy-loadé) prépare ces objectifs sans les revendiquer comme mesurés sur le terrain.
- **Compatibilité Safari iOS physique & Android physique** : vérifiée sur émulation Chromium `390×844` et `834×1194`, à compléter par un test sur appareil physique avant mise en ligne.
- **Envoi effectif sur WhatsApp Mobile** : le lien `https://wa.me/221773505050?text=...` et l'aperçu du message sont générés et vérifiés dans le DOM ; la vérification finale sur la ligne WhatsApp active du restaurant reste à faire avec le propriétaire.
