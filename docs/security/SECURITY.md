# Sécurité, Confidentialité & Durcissement (`SECURITY.md`)

> Architecture V1 conçue selon le principe de minimisation des données et de surface d'attaque réduite.

---

## 1. Posture de sécurité V1 (Site statique + passerelle WhatsApp)

1. **Zéro secret côté client** : aucune clé API, aucun mot de passe d'administration et aucun jeton privé n'est embarqué dans le code frontend ni suivi dans Git.
2. **Collecte minimale et absence de stockage serveur en V1** :
   - Le formulaire de réservation (`ReservationSection.tsx`) valide, nettoie (`sanitizeText`, suppression des chevrons `<` / `>`, longueurs maximales `maxLength`, bornage numérique `1..40` convives, date `>= aujourd'hui`) puis encode (`encodeURIComponent`) les champs pour construire le lien `https://wa.me/...`.
   - Aucune information personnelle n'est transmise à une base de données tierce ni exposée publiquement.
   - Aucun paiement ni coordonnée bancaire n'est traité sur le site (section 17).
3. **Protection contre l'injection et le détournement de navigation** :
   - Rendu JSX React natif sans `dangerouslySetInnerHTML`.
   - Tous les liens externes (`wa.me`, OpenStreetMap, Google Maps, Instagram) utilisent `rel="noopener noreferrer"`.
   - Champ leurre anti-bot (`honeypot` `website_url`, `tabIndex={-1}`, `aria-hidden="true"`) ignorant silencieusement les soumissions automatisées.
4. **Confidentialité locale** :
   - Zéro Google Analytics, zéro pixel publicitaire tiers, zéro requête vers des polices externes (les polices `@fontsource/*` sont servies localement en `.woff2`).
   - Seule la clé technique `cafe_du_rail_intro_seen_v1` dans `localStorage` mémorise l'état de l'ouverture cinématique.

---

## 2. En-têtes HTTP recommandés en production (HTTPS obligatoire)

À configurer sur l'hébergeur (Vercel `vercel.json`, Netlify `_headers`, Cloudflare Pages ou Nginx/Apache) :

- `Strict-Transport-Security: max-age=31536000; includeSubDomains`
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- `Content-Security-Policy` stricte :
  `default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self' https://wa.me;`

---

## 3. Préparation sécuritaire du futur Back-Office (Phase ultérieure)

Lorsqu'un back-office d'administration (carte, prix FCFA, suggestions expirables, demandes de réservation) sera développé :
- Authentification par session serveur signée (`HttpOnly`, `Secure`, `SameSite=Lax`) ou fournisseur d'identité éprouvé — **jamais** de mot de passe codé en dur côté client.
- Limitation de débit (*rate limiting*) et verrouillage progressif contre la force brute sur l'authentification.
- Contrôle d'accès par rôle (RBAC : `owner` / `editor`).
- Requêtes SQL strictement paramétrées (ORM / requêtes préparées), protection CSRF sur les mutations, validation stricte MIME + taille + ré-encodage des photographies téléversées, variables d'environnement exclusivement côté serveur, journalisation des actions d'administration et sauvegardes automatisées.
