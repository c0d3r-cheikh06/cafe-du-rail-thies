# Phase C.2 — Système Graphique (*Design System*)

> Traduction opérationnelle de `ART_DIRECTION.md` et `BRAND_GUIDELINES.md` en tokens CSS, règles d'accessibilité WCAG et composants éditoriaux non répétitifs.

---

## 1. Tokens chromatiques & contrastes accessibles (WCAG 2.1 AA/AAA)

### 1.1 Surfaces & fonds
| Token | Valeur | Usage |
| :--- | :--- | :--- |
| `--bg-station-night` | `#13292D` | Fond principal des scènes ferroviaires nocturnes/crépusculaires (Ouverture, Hero, Histoire, Pied de page) |
| `--bg-facade-teal` | `#234146` / `#3B5257` | Bandes architecturales, panneaux inspirés du mur réel de la façade |
| `--bg-ivory-paper` | `#F7F3EA` | Surface éditoriale diurne dominante (L'Escale, La Carte, L'Expérience, Réservation) |
| `--bg-cream-card` | `#FCFBF7` | Feuillets de carte, billets de quai, formulaires sur fond ivoire |
| `--bg-sand-warm` | `#EDE5D5` | Surfaces secondaires, encarts d'information non validée, zones photo en attente |
| `--bg-espresso-tile` | `#2C2624` | Soubassement, barres de navigation compactes, cadres photo |

### 1.2 Textes & contrastes vérifiés
| Combinaison | Ratio approximatif | Statut | Règle d'usage |
| :--- | :---: | :---: | :--- |
| `#121617` (`--ink-charcoal`) sur `#F7F3EA` (`--bg-ivory-paper`) | `~16.2:1` | **AAA** | Corps de texte, titres sur papier ivoire |
| `#3E4F52` (`--ink-muted`) sur `#F7F3EA` (`--bg-ivory-paper`) | `~7.5:1` | **AAA** | Métadonnées, descriptions secondaires |
| `#FAF7F0` (`--ink-ivory`) sur `#13292D` (`--bg-station-night`) | `~14.1:1` | **AAA** | Titres et textes sur scènes nocturnes |
| `#FAF7F0` (`--ink-ivory`) sur `#234146` | `~10.3:1` | **AAA** | Cartouches pétrole et pied de page |
| `#13292D` sur `#DAD916` (`--signal-citron`) | `~11.8:1` | **AAA** | Boutons d'action principaux « signal de départ » (texte sombre obligatoire sur jaune-citron) |
| **Interdit** : `#DAD916` en texte sur `#F7F3EA` | `< 1.6:1` | **Échec** | Ne jamais utiliser le jaune-citron comme couleur de texte sur fond clair ; réserver `#84870C` ou filets décoratifs. |
| `#FAF7F0` sur `#198AA1` (`--turquoise-rail`) | `~4.0:1` | Grands textes uniquement | Pour les boutons turquoise avec texte blanc `#FFFFFF`, foncer le fond actif à `#146F82` (`~5.4:1` AA garanti). |

### 1.3 Couleurs sémantiques & fonctionnelles
- `--status-confirmed` : `#2D6A4F` (vert quai accessible)
- `--status-pending-validation` : `#8F6023` sur fond `#FBF3E4` (badge transparent « En attente de confirmation propriétaire »)
- `--status-error` : `#B42318` sur `#FEF3F2` (erreurs de validation formulaire)
- `--rail-copper` : `#B58652` (filets fins laiton/bois clair)

---

## 2. Échelle typographique fluide (`clamp`)

- `--font-display` : `'Fraunces', Georgia, serif`
- `--font-sans` : `'Manrope', 'Segoe UI', system-ui, sans-serif`
- `--font-mono` : `'IBM Plex Mono', ui-monospace, SFMono-Regular, monospace`

| Rôle | Taille Desktop / Mobile | Interlignage | Poids |
| :--- | :--- | :---: | :---: |
| Hero Display (`h1`) | `clamp(2.85rem, 6vw, 5.15rem)` *(desktop)* / `clamp(2.35rem, 9.5vw, 3.3rem)` *(mobile)* | `1.0` | `600` |
| Titre de section (`h2`) | `clamp(1.85rem, 3.4vw, 3.1rem)` | `1.08` | `600` |
| Sous-titre éditorial (`h3`) | `clamp(1.3rem, 2vw, 1.75rem)` | `1.2` | `600` |
| Chapeau éditorial | `clamp(1.06rem, 1.3vw, 1.25rem)` | `1.65` | `400` |
| Corps courant | `1rem` (`16px`) | `1.65` | `400` |
| Signalétique quai (`mono`) | `0.75rem` (`12px`), `letter-spacing: 0.14em`, majuscules | `1.2` | `500` |

---

## 3. Rythme, grilles et diversité des compositions (Architecture V2 *La Voie Continue*)

Pour rompre définitivement avec l'empilement linéaire de cartes, chaque section s'organise autour de la trajectoire permanente du train :
1. **Accueil (`0 %` — Hero cinématographique)** : composition asymétrique sur le fond 3D plein écran, titre monumental **Fraunces**, accès directs (*La Carte*, *Réserver*, *WhatsApp*) et dégagement bas dédié sur mobile (`< 980 px`) pour laisser la locomotive s'afficher sous les boutons sans chevauchement.
2. **L'Escale (Couloir asymétrique `58 %` ivoire / `42 %` voie ouverte)** : feuillet éditorial gauche portant l'unique grande vue architecturale de la façade + index typographique numéroté (`01` à `04`), face à la voie ferrée ouverte à droite sur desktop (et fenêtre scénique dédiée sur mobile).
3. **L'Histoire (Bandeau archive Fortier + Baie panoramique centrale + Frise double rail)** : bande nocturne supérieure, traversée plein profil de la locomotive devant `THIÈS · KM 70`, puis chronologie vérifiée `1885 → 2020s`.
4. **La Carte (Voie ouverte gauche `36 %` / Grand feuillet gastronomique droite `64 %`)** : onglets horizontaux par voies (`VOIE A`..`VOIE F`) strictement contenus dans la grille (`minmax(0, 1fr)`), suggestions du moment auto-expirables et demande directe WhatsApp.
5. **Boutique Locale (Atelier bois gauche `58 %` / Voie dorée droite `42 %`)** : fond bois sombre `#271C14–#3A291C`, vignette unique du bardage `concept store` et piliers artisanaux.
6. **Galerie & Expérience (Planche sable `#EDE5D5` + Lightbox + Baie panoramique)** : cadrages distincts non répétés (enseigne claustra bois, ferronnerie & cactus, seuil ombragé), emplacements assumés pour le futur reportage culinaire et ruban expérientiel en 3 bandes.
7. **Réservation (Voie d'approche gauche `36 %` / Billet d'Escale droite `64 %`)** : formulaire adaptatif avec prévisualisation en temps réel du message WhatsApp et rappel de confirmation manuelle.
8. **Contact & Terminus (`100 %`)** : panneau gauche regroupant sceau officiel, coordonnées et itinéraires, face à la scène Terminus 3D ouverte à droite où la locomotive s'immobilise devant le quai et l'enseigne `LE CAFÉ DU RAIL`.

---

## 4. Artefacts graphiques ferroviaires originaux

Tous les artefacts restent **subtils et vectoriels légers** :
- **Filet double rail animé (`RailDivider`)** : SVG tracé au défilement (`stroke-dashoffset` déclenché par `useScrollReveal`) reliant les actes éditoriaux.
- **Badge de quai (`PlatformBadge`)** : cartouche `IBM Plex Mono` avec point citron `#DAD916` et bordure gauche accentuée.
- **Baie scénique mobile (`ScenicRailWindow`)** : fenêtre ouverte ménagée dans le flux mobile (`< 980 px`) et synchronisée avec `PerspectiveCamera.setViewOffset` pour que la locomotive reste visible d'un bout à l'autre sur smartphone.
- **Bandeau télémétrique sous-en-tête (`JourneyHUD`)** : barre fixe fine placée immédiatement sous `.site-header` sur desktop (`>= 980 px`), affichant la jauge linéaire `0 % → 100 %`, la station courante et des raccourcis directs `01`..`FIN` sans jamais recouvrir le contenu bas de page.

---

## 5. Hiérarchie des boutons (3 niveaux distincts)

1. **Action Primaire « Signal Départ »** : fond `#DAD916`, texte `#13292D`, filet subtil sombre, animation de glissement latéral d'aiguillage au survol (`Réserver une table`, `Envoyer sur WhatsApp`).
2. **Action Secondaire « Pétrole Structurant »** : fond `#146F82`, texte `#FAF7F0`, utilisé pour `Consulter la carte` et la navigation principale.
3. **Action Tertiaire « Billet Gravé »** : contour `1px solid`, fond transparent, utilisée pour les liens éditoriaux (`Explorer l'histoire de Thiès`, `Itinéraire`).

*Règle : chaque bouton déclenche une action réelle (navigation, ouverture de lightbox, filtrage de carte, copie de numéro, lien WhatsApp, appel téléphonique).*
