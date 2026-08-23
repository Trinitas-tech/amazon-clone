import ProductCard from './ProductCard';
import './ProductList.css';

// Grille de produits. Affiche un message si la liste est vide.
export default function ProductList({ products, emptyMessage = 'Aucun produit trouvé.' }) {
  if (products.length === 0) {
    return (
      <div className="product-list-empty card">
        <span role="img" aria-label="recherche">
          🔍
        </span>
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="product-list">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
