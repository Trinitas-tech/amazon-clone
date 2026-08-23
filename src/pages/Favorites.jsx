import { Link } from 'react-router-dom';
import { FaHeart } from 'react-icons/fa';
import ProductList from '../components/ProductList';
import products from '../data/products';
import { useFavorites } from '../context/FavoritesContext';
import './Favorites.css';

// Page bonus : liste des produits mis en favoris
export default function Favorites() {
  const { favorites } = useFavorites();
  const favoriteProducts = products.filter((p) => favorites.includes(p.id));

  return (
    <div className="container favorites-page">
      <div className="favorites-header">
        <h1>
          <FaHeart /> Mes favoris
        </h1>
        <p>
          {favoriteProducts.length} produit{favoriteProducts.length > 1 ? 's' : ''}
        </p>
      </div>

      {favoriteProducts.length === 0 ? (
        <div className="favorites-empty card fade-in">
          <FaHeart className="favorites-empty-icon" />
          <h2>Aucun favori pour le moment</h2>
          <p>Cliquez sur le cœur d'un produit pour l'ajouter à vos favoris.</p>
          <Link to="/" className="btn btn-primary">
            Découvrir les produits
          </Link>
        </div>
      ) : (
        <ProductList products={favoriteProducts} />
      )}
    </div>
  );
}
