# Étape B — Direction Artistique V2 : *La Voie Continue* (`ART_DIRECTION_V2.md`)

> Refonte complète des compositions, de la typographie et de la mise en scène ferroviaire autour d'un principe cardinal : **la locomotive mène le voyage de 0 % à 100 % sur chaque écran, jusqu'à son arrêt au Terminus du Café du Rail.**

---

## 1. Trois directions V2 explorées et comparées

### Piste A — *Corridor Latéral Fixe (35 / 65)*
- **Concept** : diviser l'écran en deux colonnes permanentes (voie 3D à gauche, contenu à droite).
- **Critique** : rétrécit la lecture gastronomique, empêche les grands plans panoramiques de caméra et se brise sur mobile (`390 px`). **Écartée.**

### Piste B — *Plein Écran Translucide (Cartes en flottaison)*
- **Concept** : scène 3D 100 % plein écran en permanence avec panneaux semi-transparents flottant au-dessus.
- **Critique** : excès de glassmorphism (exclu en 06.3), perte de lisibilité sur la carte culinaire et les formulaires. **Écartée.**

### Piste C — *L'Architecture de Quai & Le Décor Mouvant* (**Retenue**)
- **Concept** : un **parcours architectural asymétrique continu** construit autour de la trajectoire de la locomotive. À chaque section, les surfaces éditoriales solides (papier ivoire `#F7F3EA`, bois atelier `#2F2319`, crépuscule pétrole `#13292D`) s'ouvrent sur des **dégagements scéniques dédiés** — tantôt à droite, tantôt en bande panoramique traversante, tantôt à gauche ou en diagonale architecturale — dans lesquels la locomotive reste **toujours visible, lisible et animée** sans jamais chevaucher le texte ni les formulaires.
- **Continuité mobile** : sur téléphone (`< 768 px`), au lieu de superposer du texte sur le train ou de le cacher, la scène 3D demeure active et visible dans des **baies panoramiques dédiées en tête/transition de chaque acte** et en perspective rapprochée, pilotées par la **même progression normalisée `p ∈ [0, 1]`**.

---

## 2. Architecture de chaque section autour du voyage (`0 % → 100 %`)

| Progression | Section / Acte | Cadre caméra 3D | Composition éditoriale unique (sans répétition photo) |
| :---: | :--- | :--- | :--- |
| **`0 % – 14 %`** | **Accueil — Le Départ** | **Contre-plongée 3/4 avant** majestueuse sur la moitié droite/basse ; phare avant éclairant les rails et traverses. | Composition asymétrique pure : sceau original, titre monumental **Fraunces**, signature & actions directes (*La Carte*, *Réserver*). **Aucune miniature de façade répétée ici.** |
| **`14 % – 28 %`** | **L'Escale — Le Lieu** | **Voie ouverte à droite** (`42 %` de l'écran) pendant que la locomotive glisse parallèlement aux poteaux télégraphiques. | Feuillet éditorial **ivoire à gauche (`58 %`)** présentant l'unique **grande photographie architecturale réelle de la façade** et un index typographique numéroté des 4 vocations du lieu (sans 4 cartes arrondies identiques). |
| **`28 % – 44 %`** | **Histoire — Thiès & Le Rail** | **Travelling latéral plein profil** dans une large baie panoramique devant la borne **`THIÈS · QUAI D'ESCALE · KM 70`**. | Bande éditoriale supérieure avec l'archive **Fortier (Domaine Public)**, baie ferroviaire ouverte au centre, puis frise horizontale/étagée `1885 → 2020s` + dossier transparent de l'histoire propre du Café du Rail. |
| **`44 % – 58 %`** | **La Carte — Wagon-Restaurant** | **Plan 3/4 plongeant à gauche** longeant les lanternes chaudes de voie. | **Grand feuillet gastronomique à droite (`64 %`)** : navigation tactile par voies (`VOIE A`..`VOIE F`), suggestions du moment auto-expirables, présentation bistro éditoriale claire et demande en direct WhatsApp sans inventer de plats/prix. |
| **`58 % – 70 %`** | **Concept Store — Atelier Bois** | **Travelling arrière 3/4 dynamique sur le flanc droit**, lumière dorée rasant le bois et le laiton. | Bloc **bois chaleureux & filets laiton à gauche**, mettant en scène le détail réel du bardage **`concept store`** (sans le répéter ailleurs) et les piliers du savoir-faire local. |
| **`70 % – 82 %`** | **Galerie — Les Regards** | **Perspective large diagonale** visible dans le dégagement panoramique inférieur. | Planche éditoriale non symétrique dédiée aux détails uniques : **enseigne bois en claustra** (non répétée ailleurs), cadrages distincts, emplacement assumé pour le futur reportage culinaire + Lightbox clavier/tactile. |
| **`82 % – 92 %`** | **Réservation — L'Approche** | **Ralentissement progressif** en entrée de gare sur la **voie basse/gauche dégagée**. | Billet d'Escale poinçonné sur papier crème net avec prévisualisation en temps réel du message WhatsApp et mention explicite de confirmation après réponse. |
| **`92 % – 100 %`** | **Contact — Le Terminus** | **Freinage doux et arrêt complet** des roues devant le **heurtoir et le quai 3D `LE CAFÉ DU RAIL · TERMINUS THIÈS`**, phares passant en veille ambrée. | Scène finale combinant la locomotive stationnée en 3D, le sceau officiel, les coordonnées de la Rue Yacine Boubou (face Clinique La Conception), l'itinéraire OpenStreetMap/Google Maps et le bouton de relecture du voyage. |

---

## 3. Nouvelle identité typographique (Étape B — Essais comparatifs)

### Comparaison évaluée pour le Café du Rail
1. `Cormorant Garamond + Plus Jakarta Sans` *(V1)* : raffinée mais traits fins fragiles sur petits écrans et personnalité trop générique.
2. `Newsreader + Inter` : très journalistique, manque de chaleur artisanale et de courbes gastronomiques.
3. **`Fraunces` (Display Serif) + `Manrope` (Sans-Serif) + `IBM Plex Mono` (Signalétique)** *(Retenue)* :
   - **`Fraunces`** : serif éditoriale expressive à empattements souples et courbes chaleureuses ; ses italiques (`600 italic`) subliment *« Une escale, mille saveurs. »* et créent une résonance immédiate avec les boiseries du restaurant sans imiter le lettrage manuscrit du logo.
   - **`Manrope`** : sans-serif contemporaine ouverte, lisible dès `14 px` sur téléphone Android/iPhone, dotée d'excellents accents français et de chiffres nets pour les futurs prix en FCFA.
   - **`IBM Plex Mono`** : monospace technique de caractère évoquant les tableaux horaires ferroviaires, plaques kilométriques et billets compostés.
