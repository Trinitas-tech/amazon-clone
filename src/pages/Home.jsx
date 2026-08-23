import { useState, useEffect, useMemo } from 'react';
import { Link, useSearchParams, useLocation } from 'react-router-dom';
import { FaChevronLeft, FaChevronRight, FaTimesCircle } from 'react-icons/fa';
import Banner from '../components/Banner';
import ProductList from '../components/ProductList';
import { ProductListSkeleton } from '../components/Skeleton';
import products, { categories } from '../data/products';
import './Home.css';

const PAGE_SIZE = 8;

const sortOptions = [
  { value: 'featured', label: 'En vedette' },
  { value: 'price-asc', label: 'Prix croissant' },
  { value: 'price-desc', label: 'Prix décroissant' },
  { value: 'rating', label: 'Meilleures notes' },
  { value: 'name', label: 'Nom (A-Z)' },
];

export default function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { hash } = useLocation();
  const [loading, setLoading] = useState(true);

  const query = searchParams.get('q') || '';
  const category = searchParams.get('cat') || '';
  const sort = searchParams.get('sort') || 'featured';
  const page = Number(searchParams.get('page')) || 1;

  // Met à jour un paramètre d'URL en conservant les autres
  const updateParam = (key, value, resetPage = true) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    if (resetPage) next.delete('page');
    setSearchParams(next);
  };

  // Simule un chargement (skeleton) à chaque changement de filtre
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, [query, category, sort, page]);

  // Défile vers la grille quand l'URL contient #produits
  useEffect(() => {
    if (hash === '#produits') {
      const el = document.getElementById('produits');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [hash, searchParams]);

  // Filtrage + tri (recalculé uniquement quand nécessaire)
  const filtered = useMemo(() => {
    let list = [...products];
    if (category) list = list.filter((p) => p.category === category);
    if (query) {
      const q = query.toLowerCase();
      list = list.filter(
        (p) => p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
      );
    }
    switch (sort) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        list.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
        break;
      case 'name':
        list.sort((a, b) => a.title.localeCompare(b.title, 'fr'));
        break;
      default:
        break;
    }
    return list;
  }, [query, category, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const goToPage = (p) => {
    updateParam('page', p > 1 ? String(p) : '', false);
    document.getElementById('produits')?.scrollIntoView({ behavior: 'smooth' });
  };

  const currentCategory = categories.find((c) => c.id === category);
  const hasFilters = query || category || sort !== 'featured';

  return (
    <div className="home">
      <Banner />

      <div className="container home-body">
        {/* ===== Catégories ===== */}
        <section className="home-categories">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/?cat=${cat.id}#produits`}
              className={`category-card card ${category === cat.id ? 'active' : ''}`}
            >
              <span className="category-emoji">{cat.emoji}</span>
              <span className="category-name">{cat.name}</span>
              <span className="category-count">
                {products.filter((p) => p.category === cat.id).length} produits
              </span>
            </Link>
          ))}
        </section>

        {/* ===== Produits ===== */}
        <section id="produits" className="home-products">
          <div className="home-toolbar card">
            <div>
              <h2 className="section-title">
                {query
                  ? `Résultats pour « ${query} »`
                  : currentCategory
                    ? currentCategory.name
                    : 'Tous les produits'}
              </h2>
              <p className="home-count">
                {filtered.length} produit{filtered.length > 1 ? 's' : ''}
              </p>
            </div>

            <div className="home-filters">
              <label>
                Catégorie
                <select value={category} onChange={(e) => updateParam('cat', e.target.value)}>
                  <option value="">Toutes</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Trier par
                <select value={sort} onChange={(e) => updateParam('sort', e.target.value)}>
                  {sortOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </label>

              {hasFilters && (
                <button className="home-reset link" onClick={() => setSearchParams({})}>
                  <FaTimesCircle /> Réinitialiser
                </button>
              )}
            </div>
          </div>

          {loading ? (
            <ProductListSkeleton count={PAGE_SIZE} />
          ) : (
            <ProductList
              products={paginated}
              emptyMessage={`Aucun produit ne correspond à votre recherche${query ? ` « ${query} »` : ''}.`}
            />
          )}

          {/* ===== Pagination ===== */}
          {totalPages > 1 && (
            <nav className="pagination" aria-label="Pagination">
              <button
                className="btn btn-outline"
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage === 1}
              >
                <FaChevronLeft /> Précédent
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  className={`pagination-page ${p === currentPage ? 'active' : ''}`}
                  onClick={() => goToPage(p)}
                  aria-current={p === currentPage ? 'page' : undefined}
                >
                  {p}
                </button>
              ))}
              <button
                className="btn btn-outline"
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                Suivant <FaChevronRight />
              </button>
            </nav>
          )}
        </section>
      </div>
    </div>
  );
}
