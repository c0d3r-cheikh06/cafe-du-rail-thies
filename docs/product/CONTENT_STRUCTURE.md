# Structure des Contenus & Architecture i18n (`CONTENT_STRUCTURE.md`)

> Séparation stricte entre composants visuels, configuration commerciale centralisée (`src/data/business.ts`), catalogues évolutifs et dictionnaires de langue (`src/i18n/`).

---

## 1. Principes d'architecture des données (V1 -> Back-Office futur)

1. **Aucune chaîne éditoriale codée en dur dans les composants UI** : tout texte d'interface provient du module i18n typé (`src/i18n/types.ts` + `fr.ts`, `en.ts` préparé).
2. **Configuration commerciale centralisée (`src/data/business.ts`)** :
   - Chaque champ comporte un statut explicite (`status: 'verified' | 'pending_owner_confirmation'`).
   - L'interface publique **n'affiche jamais** les données marquées `pending_owner_confirmation` comme des faits certains (ex. horaires d'ouverture précis, liens sociaux non confirmés).
   - Le numéro WhatsApp et le numéro d'appel sont paramétrés en un point unique.
3. **Contrats de données prêts pour un futur Back-Office** :
   - `MenuCategory`, `MenuItem` (`id`, `categoryId`, `name`, `description`, `ingredients`, `allergens`, `priceFcfa`, `available`, `isChefSuggestion`, `expiresAt`, `imageSrc`, `verified`).
   - `BoutiqueProduct` (`id`, `name`, `description`, `origin`, `available`, `imageSrc`, `verified`).
   - `ReservationRequest` (`fullName`, `phone`, `date`, `time`, `partySize`, `notes`, `submittedAt`, `channel: 'whatsapp'`).
   - Le remplacement ultérieur de ces fichiers statiques par une API REST / Supabase / CMS se fera uniquement au niveau d'un adaptateur de données (`src/services/catalog.ts`), sans toucher aux vues React.

---

## 2. Parcours des 9 sections (Sections A à I)

| Section | Ancre | Rôle commercial & narratif | État de vérification des contenus |
| :--- | :--- | :--- | :--- |
| **A — Accueil Immersif** | `#accueil` | Logo officiel, signature « *Une escale, mille saveurs.* », locomotive 3D en approche, photo façade réelle, accès direct Carte & Réservation. | Logo + Façade de référence fournis ; localisation Rue Yacine Boubou (à confirmer). |
| **B — L'Escale** | `#escale` | Présentation du lieu quadruple : Restaurant, Café, Salon de thé, Concept Store, dans le respect de l'architecture réelle (bois, pétrole, carrelage sombre). | Concept général observé sur façade & annuaires ; photos intérieures à fournir. |
| **C — L'Histoire** | `#histoire` | Récit « *Dans une ville façonnée par le rail, le Café du Rail propose sa propre escale.* », frise ferroviaire vérifiée de Thiès (`1885 – années 2020`), emplacement prévu pour l'histoire propre du Café du Rail après validation propriétaire. | Dates historiques vérifiées ; histoire propre du restaurant en attente propriétaire. |
| **D — La Carte** | `#carte` | Consultation gastronomique interactive par familles, filtrage, suggestion du moment, et demande directe par WhatsApp. | Structure opérationnelle prête ; **aucun plat ni prix en FCFA inventé** tant que non validé. |
| **E — La Boutique Locale** | `#boutique` | Vitrine du Concept Store dédiée aux produits du terroir et à l'artisanat, avec demande d'information WhatsApp (sans faux panier/paiement). | Enseigne « concept store » visible sur façade ; fiches produits en attente propriétaire. |
| **F — Galerie** | `#galerie` | Planche contact des photos approuvées (façade, détails architecturaux, archives Gare de Thiès, emplacements réservés pour futur reportage culinaire) + Lightbox. | Façade réelle + cadrages architecturaux + 1 archive Domaine Public vérifiée. |
| **G — L'Expérience** | `#experience` | Les moments vécus au Café du Rail (pause café/thé, déjeuner/dîner, brunch et rencontres selon disponibilité confirmée, découverte concept store). | Sans événements ni témoignages inventés ; lien neutre d'information pour avis externes si souhaité. |
| **H — Réservation** | `#reservation` | Billet d'escale interactif : nom, téléphone, date, heure, convives, précision facultative → génération fiable du message WhatsApp prérempli + mention explicite « demande soumise à confirmation du restaurant ». | Opérationnel V1 sur le numéro répertorié (`+221 77 350 50 50`, marqué à vérifier avant lancement). |
| **I — Contact & Localisation** | `#contact` | Rue Yacine Boubou face Clinique La Conception (quartier Escale Sud), carte OpenStreetMap/itinéraire, appel direct, WhatsApp, e-mail, réseaux sociaux, horaires transparents (« à confirmer par appel/WhatsApp ») et politique de confidentialité. | Repère OSM Clinique La Conception vérifié (`14.79579, -16.92735`) ; horaires exacts en attente. |

---

## 3. Architecture i18n (`fr` actif en V1, `en` prêt)

- Fichier `src/i18n/index.tsx` : contexte React léger exposant `locale` (`'fr'` par défaut), `t` (objet fortement typé), et option `availableLocales` (`['fr']` activé en V1 ; `'en'` prêt dès validation des traductions).
- Toutes les dates, formats numériques (futurs prix `Intl.NumberFormat('fr-SN')` + `FCFA`) et textes `aria-label` passent par la couche i18n.
- Aucune traduction wolof hasardeuse n'est publiée (section 18).
