import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { FaSearch } from 'react-icons/fa';
import { categories } from '../data/products';
import './SearchBar.css';

// Barre de recherche : formulaire contrôlé qui redirige vers l'accueil
// avec les paramètres ?q=...&cat=... dans l'URL
export default function SearchBar() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [category, setCategory] = useState(searchParams.get('cat') || '');

  // Synchronise le champ avec l'URL (ex: clic sur une catégorie)
  useEffect(() => {
    setQuery(searchParams.get('q') || '');
    setCategory(searchParams.get('cat') || '');
  }, [searchParams]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (category) params.set('cat', category);
    navigate(`/${params.toString() ? `?${params.toString()}` : ''}#produits`);
  };

  return (
    <form className="searchbar" onSubmit={handleSubmit} role="search">
      <select
        className="searchbar-select"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        aria-label="Catégorie"
      >
        <option value="">Toutes</option>
        {categories.map((cat) => (
          <option key={cat.id} value={cat.id}>
            {cat.name}
          </option>
        ))}
      </select>
      <input
        type="text"
        className="searchbar-input"
        placeholder="Rechercher un produit..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Rechercher"
      />
      <button type="submit" className="searchbar-button" aria-label="Lancer la recherche">
        <FaSearch />
      </button>
    </form>
  );
}
