# Inventaire des Ressources Visuelles, Droits & Crédits (`ASSET_CREDITS.md`)

> Conformément aux sections 07.3 et 22, aucune photographie extérieure sans autorisation écrite ni image générée de faux plat n'est intégrée au site.

---

## 1. Ressources fournies par le porteur de projet (`references/`)

| Fichier local | Source & provenance | Dimensions / Format | Statut & droits | Usage prévu | Point d'attention |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `references/logo-cafe-du-rail-reference.png` | Fourni par l'utilisateur (`2026-12-11`) | `225 × 225 px`, PNG RVB fond blanc | Référence officielle de l'établissement (droits réservés au Café du Rail) | Ouverture, en-tête médaillon, pied de page, favicon | Basse résolution (`225px`) : demander SVG/AI ou PNG HD transparent avant sortie publique. |
| `references/facade-cafe-du-rail-original.jpg` | Fourni par l'utilisateur (`2026-12-11`), capture Google Maps (*« LE CAFÉ DU RAIL · il y a 3 ans »*) | `1023 × 739 px`, JPEG RVB | Référence fournie par le porteur de projet | Source des cadrages éditoriaux distincts ci-dessous (`public/assets/photos/`) | Contient des éléments d'interface Google Maps en bordure ; prévoir une photographie brute haute résolution prise sur place. |
| `references/facade-cafe-du-rail.png` | Conversion sans perte depuis la référence fournie | `1023 × 739 px`, PNG | Copie de travail locale | Analyse colorimétrique & sauvegarde référence | Identique à l'original ci-dessus. |

---

## 1.2 Dérivations locales optimisées (`public/assets/photos/` — règle stricte de non-répétition V2)

Chaque section ne reçoit qu'un cadrage architectural dédié sans réutilisation d'une même photo :

| Fichier WebP local | Poids | Extraction | Affectation unique sur le site |
| :--- | :---: | :--- | :--- |
| `public/assets/photos/facade-architectural.webp` | `105 064 o` | Recadrage sans UI Google Maps | **Section B — L'Escale** uniquement |
| `public/assets/photos/facade-concept-store.webp` | `31 108 o` | Détail bardage bois `concept store` & store | **Section E — Boutique Locale** uniquement |
| `public/assets/photos/facade-enseigne-bois.webp` | `23 608 o` | Détail claustra bois & enseigne turquoise | **Section F — Galerie** (carte large) |
| `public/assets/photos/facade-ferronnerie-cactus.webp` | `25 924 o` | Détail mur pétrole, grilles & cactus en pot | **Section F — Galerie** (carte haute) |
| `public/assets/photos/facade-terrasse-ombre.webp` | `27 692 o` | Détail parvis ombragé & plante (rognage net sans lettres coupées) | **Section F — Galerie** (carte carrée) |

---

## 2. Photographies patrimoniales documentaires (Wikimedia Commons — Section Histoire uniquement)

| Fichier | Auteur | Lien de provenance | Licence | Usage prévu | Validation |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `public/assets/history/thies-gare-aof-fortier.webp` | François-Edmond Fortier (1862–1928) | `https://commons.wikimedia.org/wiki/File:Thi%C3%A8s-La_Gare_(AOF).jpg` | **Domaine Public** (`PD-old-70` / PDM 1.0) | Illustration historique de l'ancienne gare de Thiès dans la frise chronologique (Section C) et la galerie patrimoniale | Téléchargé (`2026-12-11`), converti en WebP optimisé (`208 796 octets`), attribué en légende. |
| `File:La gare de Thiès.jpg` *(référence optionnelle)* | Babacar Dioum | `https://commons.wikimedia.org/wiki/File:La_gare_de_Thi%C3%A8s.jpg` | **CC BY-SA 4.0** (Wiki Loves Africa 2020) | Optionnel pour la partie contemporaine de l'histoire ferroviaire de Thiès | Attribution obligatoire si utilisé. |

*(Règle stricte : aucune photographie de la gare de Thiès n'est présentée comme une photo du Café du Rail lui-même.)*

---

## 3. Plan de prise de vue à demander / réaliser au Café du Rail (Thiès)

Pour remplacer les emplacements d'attente par des visuels authentiques et homogènes (section 07.4) :
1. **Façade extérieure brute (sans UI)** : vue trois-quarts de jour (lumière fin d'après-midi douce) montrant l'enseigne bois « Café du Rail RESTAURANT », le bardage « concept store » et la terrasse végétalisée.
2. **Salle & décoration ferroviaire** : plans larges et détails (mobilier bois/métal, luminaires, éléments inspirés du rail, comptoir café/salon de thé).
3. **Plats & spécialités réels** (en lumière naturelle, même température colorimétrique) :
   - 2–3 plats sénégalais / du jour réellement servis
   - 2–3 pizzas / burgers / grillades de la carte
   - Formule brunch & pâtisseries du salon de thé
   - Cafés, thés et jus locaux servis sur table
4. **Concept Store** : 4–6 photographies nettes des produits locaux et créations réellement en vente.
5. **Logo officiel HD** : fichier vectoriel (`.svg`, `.ai`, `.pdf`) ou PNG haute résolution (`>= 1200 px`) sur fond transparent.
