# Déploiement & Exploitation (`DEPLOYMENT.md`)

> Aucun déploiement public n'est lancé sans validation explicite du propriétaire (section 22).

---

## 1. Pré-requis avant mise en ligne officielle

Avant de pointer un nom de domaine public sur la production :
1. Obtenir et remplacer `public/assets/brand/logo-reference.png` par le **logo officiel vectoriel (`.svg`) ou PNG haute résolution** du Café du Rail.
2. Remplacer les cadrages issus de Google Maps par des **photographies brutes haute résolution** de la façade, de la salle, des plats et du concept store.
3. Renseigner les données commerciales validées dans `src/data/business.ts`, `src/data/menu.ts`, `src/data/boutique.ts` et `src/data/history.ts` (horaires confirmés, numéro WhatsApp vérifié, liens sociaux exacts, prix FCFA).
4. Mettre à jour les balises `<link rel="canonical">` et `sitemap.xml` / `og:url` avec l'URL définitive du site (ex. `https://lecafedurail.sn` ou domaine retenu).

---

## 2. Build de production

```powershell
pnpm install
pnpm run typecheck
pnpm run build
```

Le dossier généré `dist/` contient uniquement des fichiers statiques optimisés (HTML, CSS, JS fragmenté avec chunk isolé `vendor-three` chargé de façon paresseuse, polices WOFF2 locales, images WebP/PNG).

---

## 3. Options d'hébergement légères recommandées

- **Cloudflare Pages / Vercel / Netlify** : déploiement direct du dossier `dist/` avec certificat HTTPS automatique, compression Brotli/Gzip, et configuration des en-têtes de sécurité listés dans `docs/security/SECURITY.md`.
- **Serveur Nginx / Apache classique** : servir `dist/` en racine statique avec cache long (`Cache-Control: public, max-age=31536000, immutable` sur `/assets/*`) et cache court (`no-cache`) sur `index.html`.
