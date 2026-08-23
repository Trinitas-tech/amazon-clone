import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  FaCartPlus,
  FaBolt,
  FaHeart,
  FaRegHeart,
  FaTruck,
  FaUndo,
  FaShieldAlt,
  FaChevronRight,
} from 'react-icons/fa';
import Rating from '../components/Rating';
import ProductList from '../components/ProductList';
import { Loader } from '../components/Skeleton';
import products, { categories } from '../data/products';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';
import { useToast } from '../context/ToastContext';
import { formatPrice, discountPercent } from '../utils/format';
import './Product.css';

export default function Product() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { showToast } = useToast();

  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);

  const product = products.find((p) => p.id === Number(id));

  // Simule un chargement et remonte en haut à chaque changement de produit
  useEffect(() => {
    setLoading(true);
    setQuantity(1);
    window.scrollTo({ top: 0 });
    const timer = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(timer);
  }, [id]);

  useEffect(() => {
    document.title = product ? `${product.title} - Amazoom` : 'Produit introuvable - Amazoom';
    return () => {
      document.title = 'Amazoom - Votre boutique en ligne';
    };
  }, [product]);

  // Produit inexistant : on affiche un message plutôt que de planter
  if (!product) {
    return (
      <div className="container product-notfound">
        <h1>Produit introuvable</h1>
        <p>Ce produit n'existe pas ou n'est plus disponible.</p>
        <Link to="/" className="btn btn-primary">
          Retour à l'accueil
        </Link>
      </div>
    );
  }

  if (loading) return <Loader label="Chargement du produit..." />;

  const category = categories.find((c) => c.id === product.category);
  const discount = discountPercent(product.price, product.oldPrice);
  const favorite = isFavorite(product.id);
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAdd = () => {
    addToCart(product, quantity);
    showToast(`${quantity} article${quantity > 1 ? 's' : ''} ajouté${quantity > 1 ? 's' : ''} au panier`);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/cart');
  };

  return (
    <div className="container product-page fade-in">
      {/* Fil d'Ariane */}
      <nav className="breadcrumb" aria-label="Fil d'Ariane">
        <Link to="/">Accueil</Link>
        <FaChevronRight />
        <Link to={`/?cat=${product.category}#produits`}>{category?.name}</Link>
        <FaChevronRight />
        <span>{product.title}</span>
      </nav>

      <div className="product-layout card">
        {/* ===== Image ===== */}
        <div className="product-gallery">
          {discount > 0 && <span className="badge-promo product-badge">-{discount}%</span>}
          <img src={product.image} alt={product.title} />
        </div>

        {/* ===== Informations ===== */}
        <div className="product-info">
          <h1 className="product-title">{product.title}</h1>
          <Rating value={product.rating} reviews={product.reviews} size="lg" />
          <p className="product-category">
            Catégorie : <Link to={`/?cat=${product.category}#produits`}>{category?.name}</Link>
          </p>

          <hr className="product-divider" />

          <div className="product-pricing">
            {discount > 0 && <span className="product-discount">-{discount}%</span>}
            <span className="product-price">{formatPrice(product.price)}</span>
          </div>
          {product.oldPrice && (
            <p className="product-oldprice">
              Prix conseillé : <span className="price-old">{formatPrice(product.oldPrice)}</span>
            </p>
          )}
          <p className="product-tax">TTC, livraison gratuite pour les membres Premium.</p>

          <hr className="product-divider" />

          <h2 className="product-section-title">À propos de cet article</h2>
          <p className="product-description">{product.description}</p>

          <ul className="product-guarantees">
            <li>
              <FaTruck /> Livraison rapide sous 24-48 h
            </li>
            <li>
              <FaUndo /> Retours gratuits sous 30 jours
            </li>
            <li>
              <FaShieldAlt /> Paiement 100 % sécurisé
            </li>
          </ul>
        </div>

        {/* ===== Encart d'achat ===== */}
        <aside className="product-buybox">
          <p className="product-buybox-price">{formatPrice(product.price * quantity)}</p>
          <p className="product-delivery">
            Livraison <strong>GRATUITE</strong> demain si vous commandez dans les 6 h.
          </p>
          <p className={`product-stock ${product.stock <= 8 ? 'low' : ''}`}>
            {product.stock <= 8 ? `Plus que ${product.stock} en stock !` : 'En stock'}
          </p>

          <label className="product-qty">
            Quantité :
            <select value={quantity} onChange={(e) => setQuantity(Number(e.target.value))}>
              {Array.from({ length: Math.min(10, product.stock) }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </label>

          <button className="btn btn-primary btn-block" onClick={handleAdd}>
            <FaCartPlus /> Ajouter au panier
          </button>
          <button className="btn btn-secondary btn-block" onClick={handleBuyNow}>
            <FaBolt /> Acheter maintenant
          </button>
          <button
            className={`btn btn-outline btn-block product-fav ${favorite ? 'active' : ''}`}
            onClick={() => {
              toggleFavorite(product.id);
              showToast(favorite ? 'Retiré des favoris' : 'Ajouté aux favoris', 'info');
            }}
          >
            {favorite ? <FaHeart /> : <FaRegHeart />}
            {favorite ? 'Dans vos favoris' : 'Ajouter aux favoris'}
          </button>

          <dl className="product-meta">
            <dt>Expédié par</dt>
            <dd>Amazoom</dd>
            <dt>Vendu par</dt>
            <dd>Amazoom</dd>
            <dt>Retours</dt>
            <dd>Sous 30 jours</dd>
          </dl>
        </aside>
      </div>

      {/* ===== Produits similaires ===== */}
      {related.length > 0 && (
        <section className="product-related">
          <h2 className="section-title">Produits similaires</h2>
          <ProductList products={related} />
        </section>
      )}
    </div>
  );
}
