import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  FaShoppingCart,
  FaMapMarkerAlt,
  FaBars,
  FaTimes,
  FaMoon,
  FaSun,
  FaHeart,
  FaUser,
  FaHome,
} from 'react-icons/fa';
import SearchBar from './SearchBar';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';
import { useTheme } from '../context/ThemeContext';
import { categories } from '../data/products';
import './Navbar.css';

export default function Navbar() {
  const { totalItems } = useCart();
  const { favorites } = useFavorites();
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      {/* ===== Barre principale ===== */}
      <div className="navbar-main">
        <button
          className="navbar-burger"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Ouvrir le menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <span className="navbar-logo-text">amazoom</span>
          <span className="navbar-logo-smile" aria-hidden="true" />
        </Link>

        <div className="navbar-location">
          <FaMapMarkerAlt />
          <div>
            <span className="navbar-small">Livrer à</span>
            <strong>Wetteren 9230</strong>
          </div>
        </div>

        <div className="navbar-search">
          <SearchBar />
        </div>

        <nav className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          <NavLink to="/" className="navbar-link navbar-link-mobile-only" onClick={closeMenu}>
            <FaHome />
            <div>
              <span className="navbar-small">Retour à</span>
              <strong>Accueil</strong>
            </div>
          </NavLink>

          <NavLink to="/login" className="navbar-link" onClick={closeMenu}>
            <FaUser className="navbar-link-icon-mobile" />
            <div>
              <span className="navbar-small">Bonjour, identifiez-vous</span>
              <strong>Connexion</strong>
            </div>
          </NavLink>

          <NavLink to="/favorites" className="navbar-link" onClick={closeMenu}>
            <FaHeart className="navbar-link-icon-mobile" />
            <div>
              <span className="navbar-small">Mes</span>
              <strong>Favoris {favorites.length > 0 && `(${favorites.length})`}</strong>
            </div>
          </NavLink>

          <button className="navbar-link navbar-theme" onClick={toggleTheme} type="button">
            {theme === 'light' ? <FaMoon /> : <FaSun />}
            <div>
              <span className="navbar-small">Thème</span>
              <strong>{theme === 'light' ? 'Sombre' : 'Clair'}</strong>
            </div>
          </button>
        </nav>

        <NavLink to="/cart" className="navbar-cart" onClick={closeMenu} aria-label="Panier">
          <span className="navbar-cart-icon">
            <FaShoppingCart />
            <span className="navbar-cart-count">{totalItems}</span>
          </span>
          <strong className="navbar-cart-label">Panier</strong>
        </NavLink>
      </div>

      {/* ===== Barre de recherche (mobile) ===== */}
      <div className="navbar-search-mobile">
        <SearchBar />
      </div>

      {/* ===== Barre secondaire : catégories ===== */}
      <div className="navbar-sub">
        <NavLink to="/" end className="navbar-sub-link">
          <FaBars /> Toutes
        </NavLink>
        {categories.map((cat) => (
          <Link key={cat.id} to={`/?cat=${cat.id}#produits`} className="navbar-sub-link">
            {cat.name}
          </Link>
        ))}
        <Link to="/?sort=price-asc#produits" className="navbar-sub-link navbar-sub-promo">
          Bonnes affaires
        </Link>
      </div>

      {menuOpen && <div className="navbar-overlay" onClick={closeMenu} />}
    </header>
  );
}
