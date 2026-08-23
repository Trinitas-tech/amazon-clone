import { Link } from 'react-router-dom';
import { FaHome, FaShoppingCart } from 'react-icons/fa';
import './NotFound.css';

export default function NotFound() {
  return (
    <div className="notfound fade-in">
      <div className="notfound-dog" aria-hidden="true">
        🐕
      </div>
      <p className="notfound-code">404</p>
      <h1>Oups ! Cette page est introuvable.</h1>
      <p className="notfound-text">
        Désolé, l'adresse que vous avez saisie n'existe pas ou a été déplacée.
        Notre chien Max continue de chercher, mais il n'a rien trouvé...
      </p>
      <div className="notfound-actions">
        <Link to="/" className="btn btn-primary">
          <FaHome /> Retour à l'accueil
        </Link>
        <Link to="/cart" className="btn btn-outline">
          <FaShoppingCart /> Voir mon panier
        </Link>
      </div>
    </div>
  );
}
