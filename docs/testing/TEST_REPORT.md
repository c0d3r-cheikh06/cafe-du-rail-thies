# Rapport de Tests & Contrôle Qualité V2 (`TEST_REPORT.md`)

> Tous les résultats consignés ci-dessous correspondent exclusivement aux vérifications réellement exécutées après la dernière modification du code V2 (`2026-12-12`).

---

## 1. Vérification TypeScript & Build de production V2

- **Commandes exécutées** : `pnpm run typecheck` (`tsc --noEmit`) puis `pnpm exec vite build`.
- **Résultat** : **Succès** (code de sortie `0`, `1737` modules transformés, `✓ built in 1m 42s`).
- **Poids observés dans `dist/`** :
  - `index.html` : `2.40 kB` (`1.05 kB` gzip)
  - `index-CLYoYnfI.css` : `38.60 kB` (`8.12 kB` gzip)
  - `vendor-react-Cb4AM5Ez.js` : `11.88 kB` (`4.20 kB` gzip)
  - `RailwayController-Chldwn5w.js` *(chargé de façon différée)* : `33.94 kB` (`11.47 kB` gzip)
  - `index-DxbBZxwm.js` : `286.56 kB` (`89.03 kB` gzip)
  - `vendor-three-BB-jNj7B.js` *(chargé de façon différée)* : `536.31 kB` (`140.08 kB` gzip)
  - Polices locales `latin` uniquement (`@fontsource/fraunces`, `@fontsource/manrope`, `@fontsource/ibm-plex-mono`) embarquées en `.woff`/`.woff2` sans requête externe.

---

## 2. Contrôle visuel & fonctionnel sous navigateur réel (Chrome Headless + WebGL V2)

Exécution du script automatisé `visual_audit_v2.py` via Chrome DevTools Protocol (`Google Chrome`, rendu WebGL `ANGLE/SwiftShader`) sur le build `dist/` servi en local (`15` captures générées et inspectées visuellement) :

### 2.1 Scénarios & assertions exécutés
| Contrôle | Résultat observé |
| :--- | :--- |
| Ouverture (`IntroCurtain`) & accès direct | `v2_01_intro_1440.png` validée : logo médaillon, double filet ferroviaire SVG animé, bouton `.intro-curtain__skip` fonctionnel. |
| Scène 3D persistante (`0 % → 100 % Terminus`) | `WebGL stage ready: True`, canvas `1425 × 900`. Locomotive `BB 1104` présente sans interruption dans `#accueil` (`v2_02`), `#escale` (`v2_03`), `#histoire` (`v2_04`), `#carte` (`v2_05`), `#boutique` (`v2_06`), `#reservation` (`v2_08`) et `#contact` (`v2_09`) devant l'enseigne 3D `LE CAFÉ DU RAIL · TERMINUS`. |
| Continuité 3D mobile & tablette (`< 980 px`) | Locomotive visible sur mobile en `#accueil` (`v2_12`), entre L'Escale et L'Histoire (`v2_13`), dans la fenêtre de La Carte (`v2_14`) et au Terminus (`v2_15`) via `PerspectiveCamera.setViewOffset`. |
| Bandeau télémétrique sous-en-tête (`JourneyHUD`) | Synchronisé de `01 Accueil 0%` → `FIN Terminus 97%` sans chevauchement ni latence d'activation ; retour rapide en haut vérifié (`HUD after fast scroll back up: 0%`). |
| Navigation interactive de La Carte (`#carte`) | Clic sur `VOIE D` (`#tab-pizzas-burgers-bistro`) : titre mis à jour vers `Pizzas, Burgers & Bistro` (`v2_05`). Sur mobile `390 px`, bord droit du feuillet mesuré à `372 px <= 390 px` (aucune rognure textuelle). |
| Lightbox Galerie (`#galerie`) | Clic sur vignette d'ouverture vérifié (`Lightbox opened: True`) puis fermeture fonctionnelle. |
| Formulaire de réservation WhatsApp (`#reservation`) | Saisie (`Aminata Fall`, `+221 77 987 65 43`, `5` convives) → aperçu du message généré en direct (`Reservation live preview ok: True`) et mention explicite d'attente de confirmation (`v2_08`). |
| Intégrité des médias (`<img>`) | `9` images vérifiées dans le DOM (`imgCount: 9`), `0` image cassée (`brokenImgs: []`). |
| Erreurs JS / Exceptions runtime | `0` exception `Runtime.exceptionThrown` (`Runtime JS exceptions: 0`). |

### 2.2 Tests multi-écrans & débordement horizontal

| Gabarit testé | Résolution | Débordement horizontal (`scrollWidth > innerWidth`) |
| :--- | :---: | :---: |
| Desktop Large | `1440 × 900` | `false` (`canvasW: 1425, canvasH: 900`) |
| Ordinateur portable | `1280 × 720` | `false` |
| Tablette Portrait | `834 × 1194` | `false` |
| Mobile Smartphone | `390 × 844` | `false` (`#carte` bord droit `372 px`) |

---

## 3. Points non mesurés en conditions réseau réel (transparence)

- **Core Web Vitals terrain (LCP, INP, CLS sur connexion mobile 3G/4G au Sénégal)** : non mesurés via Lighthouse réseau réel dans cet environnement local sans connexion mobile réelle ; l'architecture (images WebP `< 210 Ko`, polices locales, Three.js lazy-loadé) prépare ces objectifs sans les revendiquer comme mesurés sur le terrain.
- **Compatibilité Safari iOS physique & Android physique** : vérifiée sur émulation Chromium `390×844` et `834×1194`, à compléter par un test sur appareil physique avant mise en ligne.
- **Envoi effectif sur WhatsApp Mobile** : le lien `https://wa.me/221773505050?text=...` et l'aperçu du message sont générés et vérifiés dans le DOM ; la vérification finale sur la ligne WhatsApp active du restaurant reste à faire avec le propriétaire.
