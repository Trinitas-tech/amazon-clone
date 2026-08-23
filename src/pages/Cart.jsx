import { Link } from 'react-router-dom';
import { FaShoppingCart, FaLock, FaTrashAlt } from 'react-icons/fa';
import CartItem from '../components/CartItem';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { formatPrice } from '../utils/format';
import './Cart.css';

const FREE_SHIPPING_THRESHOLD = 50;
const SHIPPING_COST = 4.99;

export default function Cart() {
  const { items, totalItems, totalPrice, clearCart } = useCart();
  const { showToast } = useToast();

  const shipping = totalPrice >= FREE_SHIPPING_THRESHOLD || totalPrice === 0 ? 0 : SHIPPING_COST;
  const grandTotal = totalPrice + shipping;

  const handleClear = () => {
    clearCart();
    showToast('Panier vidé', 'info');
  };

  const handleCheckout = () => {
    showToast('Commande simulée : merci pour votre achat ! 🎉');
    clearCart();
  };

  // Panier vide
  if (items.length === 0) {
    return (
      <div className="container cart-page">
        <div className="cart-empty card fade-in">
          <FaShoppingCart className="cart-empty-icon" />
          <h1>Votre panier est vide</h1>
          <p>Découvrez nos produits et ajoutez vos articles préférés.</p>
          <div className="cart-empty-actions">
            <Link to="/" className="btn btn-primary">
              Continuer mes achats
            </Link>
            <Link to="/login" className="btn btn-outline">
              Se connecter
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container cart-page">
      <div className="cart-layout">
        {/* ===== Liste des articles ===== */}
        <section className="cart-list card">
          <div className="cart-header">
            <h1>Panier</h1>
            <button className="link cart-clear" onClick={handleClear}>
              <FaTrashAlt /> Vider le panier
            </button>
          </div>
          <p className="cart-price-label">Prix</p>

          {items.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}

          <p className="cart-subtotal">
            Sous-total ({totalItems} article{totalItems > 1 ? 's' : ''}) :{' '}
            <strong>{formatPrice(totalPrice)}</strong>
          </p>
        </section>

        {/* ===== Récapitulatif ===== */}
        <aside className="cart-summary card">
          {shipping === 0 ? (
            <p className="cart-shipping-ok">✓ Votre commande bénéficie de la livraison GRATUITE.</p>
          ) : (
            <p className="cart-shipping-info">
              Ajoutez <strong>{formatPrice(FREE_SHIPPING_THRESHOLD - totalPrice)}</strong> d'articles
              pour bénéficier de la livraison gratuite.
            </p>
          )}

          <dl className="cart-summary-lines">
            <dt>Articles ({totalItems})</dt>
            <dd>{formatPrice(totalPrice)}</dd>
            <dt>Livraison</dt>
            <dd>{shipping === 0 ? 'Gratuite' : formatPrice(shipping)}</dd>
          </dl>

          <p className="cart-total">
            <span>Total</span>
            <strong>{formatPrice(grandTotal)}</strong>
          </p>

          <button className="btn btn-primary btn-block" onClick={handleCheckout}>
            <FaLock /> Passer la commande
          </button>
          <Link to="/" className="btn btn-outline btn-block">
            Continuer mes achats
          </Link>
        </aside>
      </div>
    </div>
  );
}
