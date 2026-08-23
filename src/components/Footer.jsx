import { Link } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube, FaArrowUp } from 'react-icons/fa';
import './Footer.css';

const footerColumns = [
  {
    title: 'Pour mieux nous connaître',
    links: ['À propos d\'Amazoom', 'Carrières', 'Durabilité', 'Amazoom Science'],
  },
  {
    title: 'Gagnez de l\'argent',
    links: ['Vendre sur Amazoom', 'Devenir partenaire', 'Publicité', 'Auto-publiez votre livre'],
  },
  {
    title: 'Moyens de paiement',
    links: ['Cartes de paiement', 'Paiement en plusieurs fois', 'Chèques-cadeaux', 'Recharger mon solde'],
  },
  {
    title: 'Besoin d\'aide ?',
    links: ['Suivre votre colis', 'Livraison et retours', 'Recyclage', 'Service client'],
  },
];

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="footer">
      <button className="footer-top" onClick={scrollToTop}>
        <FaArrowUp /> Retour en haut
      </button>

      <div className="footer-columns container">
        {footerColumns.map((col) => (
          <div key={col.title} className="footer-col">
            <h4>{col.title}</h4>
            <ul>
              {col.links.map((link) => (
                <li key={link}>
                  <a href="#!">{link}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <Link to="/" className="footer-logo">
            amazoom
          </Link>

          <div className="footer-social">
            <a href="#!" aria-label="Facebook">
              <FaFacebookF />
            </a>
            <a href="#!" aria-label="Instagram">
              <FaInstagram />
            </a>
            <a href="#!" aria-label="Twitter">
              <FaTwitter />
            </a>
            <a href="#!" aria-label="YouTube">
              <FaYoutube />
            </a>
          </div>

          <ul className="footer-legal">
            <li>
              <a href="#!">Conditions générales</a>
            </li>
            <li>
              <a href="#!">Confidentialité</a>
            </li>
            <li>
              <a href="#!">Cookies</a>
            </li>
          </ul>

          <p className="footer-copy">
            © {new Date().getFullYear()} Amazoom SAS — Projet pédagogique React. Société fictive,
            123 rue de la République, 75001 Paris.
          </p>
        </div>
      </div>
    </footer>
  );
}
