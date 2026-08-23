import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';
import './Rating.css';

// Affiche une note sur 5 avec des étoiles (pleines, demi, vides)
export default function Rating({ value = 0, reviews, size = 'md' }) {
  const stars = [];
  for (let i = 1; i <= 5; i += 1) {
    if (value >= i) stars.push(<FaStar key={i} />);
    else if (value >= i - 0.5) stars.push(<FaStarHalfAlt key={i} />);
    else stars.push(<FaRegStar key={i} />);
  }

  return (
    <div className={`rating rating-${size}`} aria-label={`Note : ${value} sur 5`}>
      <span className="rating-stars">{stars}</span>
      <span className="rating-value">{value.toFixed(1)}</span>
      {reviews !== undefined && (
        <span className="rating-reviews">({reviews.toLocaleString('fr-FR')})</span>
      )}
    </div>
  );
}
