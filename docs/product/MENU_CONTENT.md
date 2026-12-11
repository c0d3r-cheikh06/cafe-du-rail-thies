# Organisation de la Carte (`MENU_CONTENT.md`)

> Règle absolue (sections 09.D & 22) : **aucun plat, aucune description de recette, aucun tarif en FCFA et aucune formule non confirmée par la direction du Café du Rail ne doit être publié sur le site.**

---

## 1. Pistes de catégories recensées (à valider avec la direction)

Le cahier des charges et la recherche documentaire préliminaire identifient les familles potentielles suivantes. Elles structurent le modèle de données de la V1 sous forme d'onglets clairs, avec **état transparent de confirmation** tant que le propriétaire n'a pas transmis la carte officielle :

1. **Cafés & Salon de Thé** *(café, thés, infusions, pauses gourmandes)*
2. **Petits-déjeuners & Brunch** *(selon jours et créneaux confirmés)*
3. **Plats sénégalais & africains** *(cuisine du terroir et spécialités du jour)*
4. **Pizzas, Burgers & Bistro** *(pizzas, burgers, grillades, sandwichs/paninis, salades, accompagnements)*
5. **Desserts & Douceurs** *(pâtisseries, desserts maison selon disponibilité)*
6. **Jus locaux, Boissons & Cocktails sans alcool / maison** *(bissap, bouye, gingembre, etc. uniquement si confirmés)*

---

## 2. Schéma de fiche plat prêt pour la mise à jour & le futur Back-Office

```ts
export interface MenuItem {
  id: string;
  categoryId: MenuCategoryId;
  name: string;
  shortDescription?: string;
  keyIngredients?: string[];
  priceFcfa?: number;        // Affiché uniquement si vérifié et > 0
  allergens?: string[];      // Affiché uniquement si confirmé
  available: boolean;
  isMomentSuggestion?: boolean;
  expiresAt?: string;        // Masquage automatique si date dépassée (section 10.4)
  image?: {
    src: string;
    alt: string;
    verified: boolean;
  };
  verifiedByOwner: boolean;  // Seuls les éléments verifiedByOwner === true s'affichent
}
```

---

## 3. Fonctionnement de la section `#carte` en V1 (avant réception de la carte officielle)

Plutôt que d'afficher un tableau vide ou des plats inventés, la section **La Carte** propose une expérience utile et honnête :
1. **Navigation interactive par univers gastronomique** permettant de découvrir les pôles culinaires du lieu (et prête à afficher instantanément les plats vérifiés dès qu'ils sont ajoutés dans `src/data/menu.ts`).
2. **Module « Suggestions du moment »** déjà équipé du filtrage automatique par date d'expiration (`expiresAt`, section 10.4), affichant pour l'heure un encart éditorial invitant à consulter les suggestions du jour directement via **WhatsApp** ou par téléphone.
3. **Bouton d'action directe « Demander la carte du jour sur WhatsApp »** prérempli, ainsi qu'un **formulaire/raccourci « Réserver une table »** en continuité immédiate.
4. **Emplacement prévu pour la carte PDF imprimable** (`business.menuPdfUrl` — masqué tant qu'aucun PDF officiel n'est fourni, conformément à la section 10.3).
