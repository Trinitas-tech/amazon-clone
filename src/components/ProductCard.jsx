import { Link } from 'react-router-dom';
import { FaHeart, FaRegHeart, FaCartPlus } from 'react-icons/fa';
import Rating from './Rating';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';
import { useToast } from '../context/ToastContext';
import { formatPrice, discountPercent } from '../utils/format';
import './ProductCard.css';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { showToast } = useToast();

  const favorite = isFavorite(product.id);
  const discount = discountPercent(product.price, product.oldPrice);

  const handleAdd = () => {
    addToCart(product);
    showToast('Produit ajouté au panier');
  };

  const handleFavorite = () => {
    toggleFavorite(product.id);
    showToast(favorite ? 'Retiré des favoris' : 'Ajouté aux favoris', 'info');
  };

  return (
    <article className="product-card card fade-in">
      <button
        className={`product-card-fav ${favorite ? 'active' : ''}`}
        onClick={handleFavorite}
        aria-label={favorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
      >
        {favorite ? <FaHeart /> : <FaRegHeart />}
      </button>

      {discount > 0 && <span className="badge-promo product-card-badge">-{discount}%</span>}

      <Link to={`/product/${product.id}`} className="product-card-image">
        <img src={product.image} alt={product.title} loading="lazy" />
      </Link>

      <div className="product-card-body">
        <Link to={`/product/${product.id}`} className="product-card-title">
          {product.title}
        </Link>
        <Rating value={product.rating} reviews={product.reviews} size="sm" />
        <div className="product-card-price">
          <span className="price">{formatPrice(product.price)}</span>
          {product.oldPrice && <span className="price-old">{formatPrice(product.oldPrice)}</span>}
        </div>
        <p className="product-card-delivery">
          Livraison <strong>GRATUITE</strong> dès demain
        </p>
        <button className="btn btn-primary btn-block" onClick={handleAdd}>
          <FaCartPlus /> Ajouter au panier
        </button>
      </div>
    </article>
  );
}
