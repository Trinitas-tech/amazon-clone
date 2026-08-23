import './Skeleton.css';

// Carte "squelette" affichée pendant le chargement
export function ProductCardSkeleton() {
  return (
    <div className="skeleton-card card">
      <div className="skeleton skeleton-image" />
      <div className="skeleton skeleton-line" />
      <div className="skeleton skeleton-line short" />
      <div className="skeleton skeleton-line medium" />
      <div className="skeleton skeleton-button" />
    </div>
  );
}

export function ProductListSkeleton({ count = 8 }) {
  return (
    <div className="product-list">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}

export function Loader({ label = 'Chargement...' }) {
  return (
    <div className="loader" role="status">
      <div className="loader-spinner" />
      <span>{label}</span>
    </div>
  );
}
