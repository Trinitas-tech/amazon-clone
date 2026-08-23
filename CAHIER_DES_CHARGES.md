# Cahier des charges — Amazoom

**Projet :** Application e-commerce frontend inspirée d'Amazon
**Technologies :** React 18 · Vite 5 · React Router DOM 6 · CSS · JavaScript ES6+ · Git/GitHub
**Statut :** ✅ Terminé — 15 commits, build de production validé
**Date :** août 2026

---

## 1. Présentation du projet

### 1.1 Contexte
Réaliser une application web **frontend uniquement** reproduisant l'expérience d'une boutique en ligne de type Amazon. Aucun code d'Amazon n'est réutilisé : seuls le design et le fonctionnement servent d'inspiration. La marque fictive retenue est **Amazoom**.

### 1.2 Objectifs
- Mettre en pratique les fondamentaux de React (composants, props, hooks, routing).
- Construire une interface responsive, moderne et cohérente.
- Gérer un état global (panier, favoris, thème) sans backend.
- Travailler avec un dépôt Git organisé en commits réguliers.

### 1.3 Périmètre
| Inclus | Exclu |
| --- | --- |
| Catalogue, détail produit, panier, formulaires de connexion/inscription, page 404 | Backend, base de données, paiement réel |
| Persistance locale (localStorage) | Authentification réelle |
| Design responsive desktop / tablette / mobile | Gestion de comptes utilisateurs |

---

## 2. Technologies et outils

| Besoin | Choix | Version |
| --- | --- | --- |
| Bibliothèque UI | React | 18.3 |
| Bundler / serveur de dev | Vite | 5.4 |
| Routage | React Router DOM | 6.26 |
| Icônes | react-icons (Font Awesome) | 5.3 |
| Styles | CSS pur (un fichier par composant + variables CSS globales) | — |
| Langage | JavaScript ES6+ (modules, arrow functions, destructuring, spread, template literals) | — |
| Versionnement | Git + GitHub | — |
| Environnement | Node.js 24 / npm 11 | — |

---

## 3. Spécifications fonctionnelles

### 3.1 Pages obligatoires (6)

| # | Page | Route | Contenu / fonctionnalités |
| --- | --- | --- | --- |
| 1 | **Accueil** | `/` | Bannière carrousel (3 diapositives, défilement auto), 7 cartes catégories, grille de produits responsive, barre d'outils (filtre catégorie, tri), pagination |
| 2 | **Détail produit** | `/product/:id` | Image, nom, prix (+ ancien prix et % de remise), note en étoiles, nombre d'avis, description, stock, sélecteur de quantité, boutons « Ajouter au panier » / « Acheter maintenant » / « Favoris », fil d'Ariane, produits similaires, gestion d'un id inexistant |
| 3 | **Panier** | `/cart` | Liste des articles, modification des quantités (boutons ± et menu déroulant), suppression d'un article, vidage du panier, sous-total, frais de livraison (gratuite dès 50 €), total calculé automatiquement, état « panier vide » |
| 4 | **Connexion** | `/login` | E-mail, mot de passe (affichable), validation, bouton « Connexion » — interface seulement |
| 5 | **Inscription** | `/register` | Nom, e-mail, mot de passe, confirmation, règles de robustesse en direct, validation, bouton « Créer un compte » |
| 6 | **404** | `*` | Message d'erreur illustré et liens de retour |

Page bonus : **Favoris** (`/favorites`).

### 3.2 Navbar (toutes les pages)
- Logo Amazoom (retour accueil)
- Barre de recherche avec sélecteur de catégorie
- Liens : Accueil, Connexion, Favoris (avec compteur), bascule Thème clair/sombre
- Icône Panier avec **nombre d'articles** mis à jour en temps réel
- Barre secondaire de catégories
- Mobile : menu latéral (burger) + barre de recherche sous le logo

### 3.3 Footer
- 4 colonnes de liens fictifs (à propos, vendre, paiement, aide)
- Réseaux sociaux (Facebook, Instagram, Twitter, YouTube)
- Mentions légales, copyright dynamique, adresse fictive
- Bouton « Retour en haut »

### 3.4 Produits
- Fichier `src/data/products.js` : **24 produits** répartis en **7 catégories**
- Champs : `id`, `title`, `price`, `oldPrice` (optionnel), `image`, `rating`, `reviews`, `category`, `description`, `stock`
- **Images locales** : 24 fichiers SVG dans `src/assets/products/`

### 3.5 Fonctionnalités utilisateur

| Fonctionnalité | Obligatoire | État |
| --- | --- | --- |
| Consulter les produits | ✔ | ✅ |
| Accéder au détail d'un produit | ✔ | ✅ |
| Ajouter au panier | ✔ | ✅ |
| Supprimer un produit du panier | ✔ | ✅ |
| Modifier les quantités | ✔ | ✅ |
| Voir le nombre d'articles (Navbar) | ✔ | ✅ |
| Voir le total du panier | ✔ | ✅ |
| Naviguer entre toutes les pages | ✔ | ✅ |
| Filtre par catégorie | bonus | ✅ |
| Tri (prix croissant/décroissant, note, nom) | bonus | ✅ |
| Recherche par mot-clé | bonus | ✅ |
| Pagination (8 produits / page) | bonus | ✅ |
| Favoris | bonus | ✅ |
| Mode sombre | bonus | ✅ |
| Toast d'ajout au panier | bonus | ✅ |
| Loader / skeleton loading | bonus | ✅ |
| Animations CSS | bonus | ✅ |
| Persistance localStorage (panier, favoris, thème) | bonus | ✅ |

---

## 4. Spécifications techniques

### 4.1 Architecture des dossiers
```
amazon-clone/
├── index.html
├── package.json
├── vite.config.js
├── public/favicon.svg
└── src/
    ├── main.jsx              # point d'entrée, BrowserRouter + providers
    ├── App.jsx               # déclaration des routes
    ├── index.css             # variables CSS, reset, utilitaires, animations
    ├── assets/products/      # 24 images SVG
    ├── components/           # Navbar, Footer, SearchBar, Banner, ProductCard,
    │                         # ProductList, Rating, CartItem, Toast, Skeleton, ScrollToTop
    ├── context/              # CartContext, FavoritesContext, ThemeContext, ToastContext
    ├── data/products.js      # produits + catégories
    ├── hooks/useLocalStorage.js
    ├── pages/                # Home, Product, Cart, Favorites, Login, Register, NotFound
    └── utils/format.js       # formatPrice, discountPercent
```

### 4.2 Gestion de l'état
| Contexte | Rôle | Persistance |
| --- | --- | --- |
| `CartContext` | `items`, `addToCart`, `removeFromCart`, `updateQuantity`, `clearCart`, `totalItems`, `totalPrice` (via `useMemo`) | localStorage |
| `FavoritesContext` | liste d'ids favoris, `toggleFavorite`, `isFavorite` | localStorage |
| `ThemeContext` | thème clair/sombre appliqué via `data-theme` sur `<html>` | localStorage |
| `ToastContext` | file de notifications temporaires (3 s) | — |

### 4.3 Routage
`BrowserRouter` → `Routes` avec 7 routes (voir §3.1). Paramètres d'URL utilisés sur l'accueil : `?q=` (recherche), `?cat=` (catégorie), `?sort=` (tri), `?page=` (pagination), ancre `#produits`.

### 4.4 Notions React mises en œuvre
JSX · composants fonctionnels · props · `useState` · `useEffect` · `useMemo` · `useContext` · hook personnalisé (`useLocalStorage`) · `Routes`/`Route`/`Link`/`NavLink`/`useParams`/`useNavigate`/`useSearchParams` · `map()` avec `key` · gestion des événements · formulaires contrôlés avec validation · rendu conditionnel · import/export ES modules · images locales importées · icônes React.

### 4.5 Responsive design
Points de rupture (media queries) : **1100 px, 1024 px, 900 px, 768 px, 640 px, 600 px, 480 px, 420 px**.
- Grille produits : 4 → 3 → 2 → 1 colonnes
- Catégories : 7 → 4 → 3 → 2 colonnes
- Navbar : menu latéral + recherche dédiée sur mobile
- Page produit : 3 colonnes → 2 → 1
- Panier : liste + récapitulatif côte à côte → empilés

### 4.6 Design
Palette inspirée d'Amazon : fond `#eaeded`, navbar `#131921` / `#232f3e`, accent orange `#ff9900`, boutons jaunes `#ffd814`. Thème sombre via variables CSS. Transitions et animations (`fadeIn`, `float`, `shimmer`, `toastIn`, `spin`).

---

## 5. Organisation Git

| Commit | Description |
| --- | --- |
| 1 | Initialisation du projet |
| 2 | Ajout des données produits et des images locales |
| 3 | Ajout des styles globaux et des hooks utilitaires |
| 4 | Ajout du panier (CartContext), favoris, thème et toasts |
| 5 | Création de la Navbar et de la barre de recherche |
| 6 | Création du Footer |
| 7 | Ajout des composants produits (ProductCard, ProductList, Rating, Skeleton, Banner) |
| 8 | Affichage des produits sur l'accueil avec filtres, tri et pagination |
| 9 | Ajout de la page détail produit |
| 10 | Ajout de la page panier avec calcul du total et des favoris |
| 11 | Ajout des pages Connexion et Inscription (formulaires contrôlés) |
| 12 | Ajout de la page 404 |
| 13 | Ajout du Router et assemblage de l'application |
| 14 | Responsive terminé et ajustements visuels |
| 15 | Projet final : README et derniers tests |

---

## 6. Étapes de réalisation

| Étape | Contenu | État |
| --- | --- | --- |
| 1 | Initialiser le projet Vite | ✅ |
| 2 | Créer les composants | ✅ |
| 3 | Ajouter le Router | ✅ |
| 4 | Afficher les produits | ✅ |
| 5 | Créer le panier | ✅ |
| 6 | Calculer le total | ✅ |
| 7 | Ajouter le responsive | ✅ |
| 8 | Corriger les erreurs | ✅ |
| 9 | Derniers tests | ✅ |
| 10 | Envoyer le projet (GitHub) | 🔜 voir §8 |

---

## 7. Tests et validation

- **Build de production** : `npm run build` → 104 modules, 0 erreur (JS ≈ 247 Ko, CSS ≈ 27 Ko).
- **Rendu de toutes les routes** vérifié par script : `/`, `/?q=casque&cat=electronique&sort=price-asc`, `/?page=2`, `/product/1`, `/product/999`, `/cart`, `/favorites`, `/login`, `/register`, `/page-inexistante` → aucune exception.
- **Scénario de démonstration conseillé** :
  1. Accueil → cliquer une catégorie → trier par prix → changer de page.
  2. Rechercher « casque » dans la barre de recherche.
  3. Ouvrir un produit → choisir la quantité 2 → « Ajouter au panier » (toast + compteur).
  4. Panier → modifier la quantité, supprimer un article, observer le total.
  5. Ajouter un favori → page Favoris.
  6. Connexion / Inscription : soumettre vide (erreurs), puis un formulaire valide.
  7. Taper une URL inexistante → page 404.
  8. Activer le mode sombre, puis réduire la fenêtre (tablette / mobile).

---

## 8. Commandes

### Installation et lancement
```bash
# 1. Se placer dans le projet
cd C:\Users\ntira\amazon-clone

# 2. Installer les dépendances (une seule fois)
npm install

# 3. Lancer le serveur de développement
npm run dev
#   → http://localhost:5173

# 4. Générer la version de production
npm run build
#   → dossier dist/

# 5. Prévisualiser le build de production
npm run preview
```

### Git (déjà effectué)
```bash
git init -b main
git add -A
git commit -m "Initialisation du projet"
# ... 15 commits au total (voir §5)
git log --oneline        # voir l'historique
```

### Envoi sur GitHub (à faire)
```bash
# Option A : avec GitHub CLI
gh auth login
gh repo create amazon-clone --public --source=. --push

# Option B : manuellement (créer d'abord le dépôt vide sur github.com)
git remote add origin https://github.com/<votre-compte>/amazon-clone.git
git push -u origin main
```

### Créer un projet similaire depuis zéro (pour mémoire)
```bash
npm create vite@latest amazon-clone -- --template react
cd amazon-clone
npm install
npm install react-router-dom react-icons
npm run dev
```

---

## 9. Livrables

- Code source complet (`amazon-clone/`) avec historique Git
- `README.md` : guide de démarrage
- `CAHIER_DES_CHARGES.md` : ce document
- Build de production (`npm run build` → `dist/`)
- Dépôt GitHub (après `git push`)
