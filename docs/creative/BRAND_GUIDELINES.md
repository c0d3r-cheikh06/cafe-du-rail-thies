# Phase C.1 — Identité de Marque (*Brand Guidelines*)

> Document de référence strict pour la préservation de l'identité visuelle du **Café du Rail**.

---

## 1. Le Logo : respect absolu de l'identité existante

### 1.1 Anatomie observée (`logo-cafe-du-rail-reference.png`, `225 × 225 px`)
Le logo original du Café du Rail se compose de quatre éléments indissociables :
1. **L'anneau circulaire au pinceau** : tracé dynamique en plusieurs passes concentriques irrégulières, ouvert sur le quadrant supérieur droit, en **bleu pétrole sourd** (`#4E7A78` / `#235058`).
2. **La calligraphie manuscrite** :
   - « **Café** » et « **Rail** » en script incliné gras, rempli en **turquoise océan** (`#198AA1`) avec ombre portée / contour extrudé **charbon** (`#080A0A`).
   - « **du** » en script lié central, plein **noir charbon** (`#080A0A`).
   - Particularité de composition : les lettres extrêmes (« C » à gauche, « l » à droite) débordent volontairement de l'anneau circulaire.
3. **La double courbe ferroviaire** (sous le lettrage) :
   - Arc supérieur fuselé : **jaune-citron lumineux** (`#DAD916` sur le logo ; patiné **vert-lime** `#A6A580` sur l'enseigne bois extérieure).
   - Arc inférieur fuselé : **bleu céruléen** (`#0E91B3`).
   - Ces deux traits convergents figurent deux rails en perspective et donnent le sens du mouvement vers la droite.

### 1.2 Règles strictes d'intégrité (Section 03)
- **Interdictions absolues** :
  - Ne jamais recomposer le lettrage avec une police système ou Google Fonts en le présentant comme le logo officiel.
  - Ne jamais supprimer les deux arcs ferroviaires ni modifier la couleur noire de « du ».
  - Ne jamais redessiner arbitrairement l'anneau au pinceau ou déformer les proportions (`1:1`).
- **Statut du fichier actuel** : l'image disponible étant une référence basse résolution (`225 × 225 px` sur fond blanc `#FFFFFF`), **une version vectorielle officielle (`.svg`/`.ai`/`.pdf`) ou PNG HD transparente doit impérativement être demandée au propriétaire avant mise en production publique.**

### 1.3 Variantes d'intégration numérique autorisées

| Usage | Intégration retenue | Protection visuelle |
| :--- | :--- | :--- |
| **Fond clair / ivoire** (`#F7F3EA`, `#FFFFFF`) | Logo original intégré sur pastille blanche/ivoire ou fusion `mix-blend-mode: multiply` sur surfaces unies claires. | Préserve 100 % des traits fins du pinceau et le noir de « du » sans crénelage. |
| **Fond sombre / bleu pétrole** (`#13292D`, `#3B5257`) | **Médaillon circulaire officiel** : logo original intact serti dans un disque ivoire pur (`#FAF7F0`) bordé d'un fin filet pétrole/laiton. | Respecte l'original sans inverser ses couleurs ni noyer « du » sur fond sombre. |
| **Favicon (`16px`–`64px`, Apple Touch Icon)** | Logo original centré sur disque blanc net (sans découpe des débordements « C » et « l » grâce à une marge interne de `10 %`). | Lisibilité maximale dans les onglets navigateur. |
| **En-tête de carte / Menu imprimable** | Version médaillon centrée avec zone de protection minimale égale à la hauteur de la lettre « u » de « du » tout autour. | Jamais collé aux bords ou recouvert par un badge. |
| **Réseaux sociaux (avatar carré/rond)** | Format `1:1` centré dans un cercle blanc avec `12 %` de respiration périphérique pour éviter toute rognure par le masque circulaire Instagram/Facebook/WhatsApp. | Aucun rognage des lettres extrêmes. |

---

## 2. Palette chromatique extraite des références officielles

Toutes les teintes proviennent directement de l'échantillonnage de `logo-cafe-du-rail-reference.png` et `facade-cafe-du-rail-original.jpg`.

### 2.1 Palette principale (Identité du lieu)

| Rôle | Nom de marque | Valeur HEX | Origine mesurée |
| :--- | :--- | :--- | :--- |
| Primaire profonde | **Pétrole Façade** | `#3B5257` *(variante sombre `#13292D`, médiane `#264146`)* | Mur principal de la façade réelle |
| Primaire vive | **Turquoise Rail** | `#198AA1` | Lettrage « Café » & « Rail » du logo |
| Primaire structurante | **Céruléen Voie** | `#0E91B3` | Arc rail inférieur du logo |
| Anneau patrimoine | **Pétrole Pinceau** | `#4E7A78` *(trait dense `#235058`)* | Anneau circulaire brossé du logo |
| Accent signature | **Citron Signal** | `#DAD916` *(variante adoucie `#B8BA1E` pour lisibilité sur clair)* | Arc rail supérieur du logo *(à utiliser avec parcimonie : filets, indicateurs actifs, signaux — jamais pour de grands textes)* |

### 2.2 Palette secondaire (Matières de Thiès & façade)

| Rôle | Nom de marque | Valeur HEX | Origine mesurée |
| :--- | :--- | :--- | :--- |
| Chaleur architecturale | **Bois Claustra** | `#826544` *(clair `#C9A678`, sombre `#5B432A`)* | Piliers bois et mur « concept store » |
| Accent végétal | **Lime Enseigne** | `#8FA84E` | Arc extérieur patiné de l'enseigne bois & feuillage |
| Surface sombre minérale | **Carreau Espresso** | `#2C2624` *(encre noire `#121617`)* | Soubassement en carrelage carré de la façade & ombre « du » |
| Papier éditorial | **Ivoire Escale** | `#F7F3EA` *(papier pur `#FCFBF7`, sable `#EDE5D5`)* | Contraste chaleureux inspiré du carnet de voyage et des lettres « concept store » |

---

## 3. Typographie éditoriale (Complémentaire au logo)

Le logo possédant déjà une **calligraphie manuscrite très expressive**, la typographie du site ne doit **jamais la concurrencer par une autre police cursive**.

Association retenue en V2 (après évaluation comparative consignée dans `ART_DIRECTION_V2.md`) :
1. **Titres & grands récits (Serif éditoriale expressive)** : **`Fraunces`** *(repli serif `Georgia, serif`)*
   - Remplace `Cormorant Garamond` (V1) par une courbe plus chaleureuse et organique en résonance avec les boiseries de l'établissement.
   - Graisses locales latin uniquement : `500`, `600`, `700` + italique `600` pour les accroches poétiques (« *Une escale, mille saveurs.* »).
2. **Corps de texte & navigation (Sans-serif contemporaine ouverte)** : **`Manrope`** *(repli système `'Segoe UI', system-ui, sans-serif`)*
   - Remplace `Plus Jakarta Sans` (V1) pour une lisibilité accrue dès `14 px` sur smartphone et une excellente prise en charge des diacritiques français et chiffres tabulaires (futurs prix en FCFA).
3. **Signalétique de quai & télémétrie de voyage (Monospace technique)** : **`IBM Plex Mono`** *(en petites capitales espacées pour les numéros de quai `QUAI 01`, bornes kilométriques `KM 70`, repères `0 % → TERMINUS`)*
   - Clin d'œil direct aux plaques de gare, billets poinçonnés et horlogerie ferroviaire, sans jamais envahir le texte courant.

---

## 4. Voix de marque & tonalité rédactionnelle

- **Chaleureuse et accueillante (*Teranga*)** : on invite à faire halte, partager un café, découvrir le terroir, jamais un ton froid ou robotique.
- **Éditoriale et ancrée à Thiès** : vocabulaire sobre du voyage et de la table (*escale, quai, passage, table, savoir-faire, terroir*), sans caricature ni folklore excessif.
- **Transparente et honnête** : les demandes de réservation précisent explicitement qu'elles sont confirmées après réponse du restaurant ; aucune promesse commerciale non validée n'est affichée.
