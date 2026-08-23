# Amazoom — Boutique en ligne inspirée d'Amazon

Application **frontend** complète réalisée avec **React + Vite**, inspirée du design et du fonctionnement d'Amazon (aucun code d'Amazon n'est réutilisé).

## 🚀 Démarrage

```bash
npm install      # installer les dépendances
npm run dev      # lancer le serveur de développement (http://localhost:5173)
npm run build    # générer la version de production dans dist/
npm run preview  # prévisualiser le build
```

## 📸 Captures d'écran

### Accueil
Bannière carrousel, catégories, filtres et grille de produits.

![Page d'accueil](docs/screenshots/accueil.png)

### Filtres, tri et recherche
Catégorie « Électronique » triée par prix croissant.

![Filtres et tri](docs/screenshots/filtres.png)

### Détail d'un produit
Image, prix et remise, note, description, encart d'achat et produits similaires.

![Page produit](docs/screenshots/produit.png)

### Panier
Quantités modifiables, suppression, sous-total et total calculés automatiquement.

![Panier](docs/screenshots/panier.png)

### Favoris, connexion, inscription et 404

| Favoris | Connexion |
| :---: | :---: |
| ![Favoris](docs/screenshots/favoris.png) | ![Connexion](docs/screenshots/connexion.png) |

| Inscription | Page 404 |
| :---: | :---: |
| ![Inscription](docs/screenshots/inscription.png) | ![Page 404](docs/screenshots/404.png) |

### Mode sombre

![Mode sombre](docs/screenshots/mode-sombre.png)

### Version mobile (390 px)

| Accueil | Produit | Panier |
| :---: | :---: | :---: |
| ![Mobile accueil](docs/screenshots/mobile-accueil.png) | ![Mobile produit](docs/screenshots/mobile-produit.png) | ![Mobile panier](docs/screenshots/mobile-panier.png) |

> Captures générées automatiquement avec `node scripts/screenshots.mjs` (Chrome headless, serveur de dev lancé).

## 🛠️ Technologies

- React 18, Vite 5
- React Router DOM 6
- CSS (fichier par composant + variables CSS globales)
- JavaScript ES6+
- react-icons (icônes)

## 📄 Pages

| Route            | Page                                                                                       |
| ---------------- | ------------------------------------------------------------------------------------------ |
| `/`              | Accueil : bannière carrousel, catégories, grille de produits, filtres, tri, pagination     |
| `/product/:id`   | Détail d'un produit : image, prix, note, description, quantité, bouton « Ajouter au panier » |
| `/cart`          | Panier : quantités modifiables, suppression, sous-total, livraison, total automatique       |
| `/favorites`     | Favoris (bonus)                                                                            |
| `/login`         | Connexion (interface uniquement, validation du formulaire)                                 |
| `/register`      | Inscription (nom, e-mail, mot de passe, confirmation)                                      |
| `*`              | Page 404                                                                                   |

## ✅ Fonctionnalités

- Consulter les produits (24 produits, 7 catégories, images locales SVG)
- Rechercher un produit (barre de recherche + filtre par catégorie)
- Trier par prix, note ou nom
- Pagination (8 produits par page)
- Ajouter au panier, modifier les quantités, supprimer un produit
- Compteur d'articles dans la Navbar, total calculé automatiquement
- Panier et favoris persistés dans le `localStorage`
- Mode sombre
- Toast de confirmation, skeleton loading, animations CSS
- Responsive : desktop, tablette et mobile (menu latéral sur mobile)

## 🗂️ Structure

```
src/
  assets/products/   # 24 images SVG locales
  components/        # Navbar, Footer, SearchBar, Banner, ProductCard, ProductList,
                     # Rating, CartItem, Toast, Skeleton, ScrollToTop
  context/           # CartContext, FavoritesContext, ThemeContext, ToastContext
  data/products.js   # liste des produits et des catégories
  hooks/             # useLocalStorage
  pages/             # Home, Product, Cart, Favorites, Login, Register, NotFound
  utils/format.js    # formatage des prix
  App.jsx            # routes
  main.jsx           # point d'entrée + providers
```

## 📚 Notions React utilisées

JSX, composants, props, `useState`, `useEffect`, `useMemo`, `useContext`, hook personnalisé, React Router (`Routes`, `Link`, `NavLink`, `useParams`, `useNavigate`, `useSearchParams`), `map()`, gestion des événements, formulaires contrôlés avec validation, rendu conditionnel, import/export, images locales, icônes.

---

Projet pédagogique — Amazoom est une société fictive.
