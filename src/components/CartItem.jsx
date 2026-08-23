import { Link } from 'react-router-dom';
import { FaTrashAlt, FaMinus, FaPlus } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { formatPrice } from '../utils/format';
import './CartItem.css';

export default function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart();
  const { showToast } = useToast();

  const handleRemove = () => {
    removeFromCart(item.id);
    showToast('Produit supprimé du panier', 'info');
  };

  const handleSelect = (e) => {
    updateQuantity(item.id, Number(e.target.value));
  };

  return (
    <div className="cart-item fade-in">
      <Link to={`/product/${item.id}`} className="cart-item-image">
        <img src={item.image} alt={item.title} />
      </Link>

      <div className="cart-item-info">
        <Link to={`/product/${item.id}`} className="cart-item-title">
          {item.title}
        </Link>
        <span className="cart-item-stock">En stock</span>
        <span className="cart-item-unit">Prix unitaire : {formatPrice(item.price)}</span>

        <div className="cart-item-actions">
          <div className="cart-item-qty">
            <button
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              aria-label="Diminuer la quantité"
            >
              {item.quantity === 1 ? <FaTrashAlt /> : <FaMinus />}
            </button>
            <select value={item.quantity} onChange={handleSelect} aria-label="Quantité">
              {Array.from({ length: Math.max(10, item.quantity) }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
            <button
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              aria-label="Augmenter la quantité"
            >
              <FaPlus />
            </button>
          </div>
          <button className="cart-item-remove link" onClick={handleRemove}>
            Supprimer
          </button>
        </div>
      </div>

      <div className="cart-item-total price">{formatPrice(item.price * item.quantity)}</div>
    </div>
  );
}
