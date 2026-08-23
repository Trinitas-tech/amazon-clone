import { FaCheckCircle, FaInfoCircle, FaTimes } from 'react-icons/fa';
import './Toast.css';

export default function Toast({ message, type = 'success', onClose }) {
  return (
    <div className={`toast toast-${type}`} role="status">
      {type === 'success' ? <FaCheckCircle /> : <FaInfoCircle />}
      <span>{message}</span>
      <button className="toast-close" onClick={onClose} aria-label="Fermer">
        <FaTimes />
      </button>
    </div>
  );
}
