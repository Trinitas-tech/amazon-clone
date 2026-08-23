import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import './Banner.css';

const slides = [
  {
    id: 1,
    title: 'Les grandes offres de la rentrée',
    subtitle: "Jusqu'à -40 % sur l'électronique",
    cta: 'Découvrir',
    link: '/?cat=electronique#produits',
    emoji: '🎧',
    gradient: 'linear-gradient(120deg, #0f2027, #203a43, #2c5364)',
  },
  {
    id: 2,
    title: 'Tout pour la maison',
    subtitle: 'Cuisine, déco et plantes à petits prix',
    cta: 'Voir la sélection',
    link: '/?cat=maison#produits',
    emoji: '☕',
    gradient: 'linear-gradient(120deg, #7f1d1d, #b45309, #f59e0b)',
  },
  {
    id: 3,
    title: 'Bougez avec style',
    subtitle: 'Mode & sport : les nouveautés sont arrivées',
    cta: 'Explorer',
    link: '/?cat=sport#produits',
    emoji: '👟',
    gradient: 'linear-gradient(120deg, #1e3a8a, #2563eb, #06b6d4)',
  },
];

export default function Banner() {
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setIndex((i) => (i + 1) % slides.length);

  // Défilement automatique toutes les 5 secondes
  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="banner" aria-label="Promotions">
      <div className="banner-track" style={{ transform: `translateX(-${index * 100}%)` }}>
        {slides.map((slide) => (
          <div key={slide.id} className="banner-slide" style={{ background: slide.gradient }}>
            <div className="banner-content">
              <h1>{slide.title}</h1>
              <p>{slide.subtitle}</p>
              <Link to={slide.link} className="btn btn-secondary">
                {slide.cta}
              </Link>
            </div>
            <div className="banner-emoji" aria-hidden="true">
              {slide.emoji}
            </div>
          </div>
        ))}
      </div>

      <button className="banner-arrow banner-arrow-left" onClick={prev} aria-label="Précédent">
        <FaChevronLeft />
      </button>
      <button className="banner-arrow banner-arrow-right" onClick={next} aria-label="Suivant">
        <FaChevronRight />
      </button>

      <div className="banner-dots">
        {slides.map((slide, i) => (
          <button
            key={slide.id}
            className={`banner-dot ${i === index ? 'active' : ''}`}
            onClick={() => setIndex(i)}
            aria-label={`Aller à la diapositive ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
