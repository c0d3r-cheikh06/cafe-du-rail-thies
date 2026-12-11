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

- `--font-display` : `'Cormorant Garamond', Georgia, serif`
- `--font-sans` : `'Plus Jakarta Sans', 'Segoe UI', system-ui, sans-serif`
- `--font-mono` : `'JetBrains Mono', ui-monospace, monospace`

| Rôle | Taille Desktop / Mobile | Interlignage | Poids |
| :--- | :--- | :---: | :---: |
| Hero Display (`h1`) | `clamp(2.5rem, 5.4vw, 4.75rem)` | `1.02` | `600` |
| Titre de section (`h2`) | `clamp(1.85rem, 3.4vw, 3.1rem)` | `1.08` | `600` |
| Sous-titre éditorial (`h3`) | `clamp(1.3rem, 2vw, 1.75rem)` | `1.2` | `600` |
| Chapeau éditorial | `clamp(1.06rem, 1.3vw, 1.25rem)` | `1.65` | `400` |
| Corps courant | `1rem` (`16px`) | `1.65` | `400` |
| Signalétique quai (`mono`) | `0.75rem` (`12px`), `letter-spacing: 0.14em`, majuscules | `1.2` | `500` |

---

## 3. Rythme, grilles et diversité des compositions

Pour éviter l'effet « suite de cartes identiques », chaque section emploie une grammaire spatiale dédiée :
1. **Accueil (Hero asymétrique 7/5)** : colonne gauche éditoriale (signature, accès direct Menu / Réservation / WhatsApp) + fenêtre panoramique droite intégrant la **façade réelle** et le **corridor 3D du train** en premier plan maîtrisé.
2. **L'Escale (Mosaïque architecturale 4+8)** : colonne manifeste ancrée + diptyque bois/pétrole exposant les 4 pôles confirmés (*Restaurant, Café, Salon de thé, Concept Store*) avec des proportions différentes, sans 4 cartes symétriques génériques.
3. **L'Histoire (Frise ferroviaire horizontale/verticale interactive)** : ligne de voie ferrée double continue reliée au scroll, jalons typographiques `1885 — 1907/1924 — 1923 — 1938 — 1947 — 2020s` accompagnés par la caméra 3D latérale du train et l'archive historique de la gare de Thiès.
4. **La Carte (Feuillet de Wagon-Restaurant & Tableau de Quai)** : navigation tactile horizontale entre familles culinaires + vue double colonne éditoriale (pas de grille de cartes e-commerce) prête à recevoir les plats vérifiés et prix en FCFA, avec demande de suggestion du jour via WhatsApp.
5. **Boutique Locale (Vitrine Atelier Bois)** : étagères éditoriales inspirées du bardage « concept store » en lames de bois horizontales, avec fiches d'information + bouton de demande directe (aucun panier simulé).
6. **Galerie (Planche Contact Curatée)** : format asymétrique éditorial (grand format + détails architecturaux + lightbox clavier/tactile accessible).
7. **Réservation (Billet d'Escale Poinçonné)** : véritable ticket à encoches latérales semi-circulaires, numéro de quai dynamique, formulaire ergonomique en 2 colonnes et aperçu en direct du message WhatsApp prérempli.

---

## 4. Artefacts graphiques ferroviaires originaux

Tous les artefacts restent **subtils et vectoriels légers (CSS / inline SVG < 2 Ko)** :
- **Filet double rail (`RailDivider`)** : deux lignes horizontales de `1px` séparées de `4px` ponctuées de fines traverses rythmées (rappel direct des rails du logo).
- **Badge de quai (`PlatformStamp`)** : cartouche technique `QUAI 01 · L'ESCALE` en `JetBrains Mono` avec filet laiton `#B58652` et point lumineux citron `#DAD916`.
- **Billet poinçonné (`TicketSurface`)** : découpes latérales CSS radial-gradient évoquant un billet de gare composté, utilisé exclusivement sur le bloc Réservation et l'invitation d'ouverture.
- **Indicateur d'avancement du voyage (`JourneyRailTracker`)** : discret rail vertical fixe sur grand écran indiquant la station active (`01 Accueil` → `07 Contact`) et permettant un saut fluide vers chaque section.

---

## 5. Hiérarchie des boutons (3 niveaux distincts)

1. **Action Primaire « Signal Départ »** : fond `#DAD916`, texte `#13292D`, filet subtil sombre, animation de glissement latéral d'aiguillage au survol (`Réserver une table`, `Envoyer sur WhatsApp`).
2. **Action Secondaire « Pétrole Structurant »** : fond `#146F82`, texte `#FAF7F0`, utilisé pour `Consulter la carte` et la navigation principale.
3. **Action Tertiaire « Billet Gravé »** : contour `1px solid`, fond transparent, utilisée pour les liens éditoriaux (`Explorer l'histoire de Thiès`, `Itinéraire`).

*Règle : chaque bouton déclenche une action réelle (navigation, ouverture de lightbox, filtrage de carte, copie de numéro, lien WhatsApp, appel téléphonique).*
