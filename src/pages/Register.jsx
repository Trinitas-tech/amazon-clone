import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaCheck, FaTimes } from 'react-icons/fa';
import { useToast } from '../context/ToastContext';
import './Auth.css';

const initialForm = { name: '', email: '', password: '', confirm: '' };

export default function Register() {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  // Règles de robustesse du mot de passe (affichées en direct)
  const rules = [
    { label: 'Au moins 8 caractères', ok: form.password.length >= 8 },
    { label: 'Une majuscule', ok: /[A-Z]/.test(form.password) },
    { label: 'Un chiffre', ok: /\d/.test(form.password) },
  ];

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Veuillez saisir votre nom.';
    else if (form.name.trim().length < 2) newErrors.name = 'Le nom doit contenir au moins 2 caractères.';

    if (!form.email.trim()) newErrors.email = 'Veuillez saisir votre adresse e-mail.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = 'Adresse e-mail invalide.';

    if (!form.password) newErrors.password = 'Veuillez choisir un mot de passe.';
    else if (!rules.every((r) => r.ok)) newErrors.password = 'Le mot de passe ne respecte pas toutes les règles.';

    if (!form.confirm) newErrors.confirm = 'Veuillez confirmer votre mot de passe.';
    else if (form.confirm !== form.password) newErrors.confirm = 'Les mots de passe ne correspondent pas.';

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      showToast(`Compte créé pour ${form.name} ! (inscription simulée)`);
      setForm(initialForm);
      navigate('/login');
    }, 800);
  };

  return (
    <div className="auth-page">
      <Link to="/" className="auth-logo">
        amazoom
      </Link>

      <form className="auth-card card" onSubmit={handleSubmit} noValidate>
        <h1>Créer un compte</h1>

        <div className="auth-field">
          <label htmlFor="name">Votre nom</label>
          <input
            id="name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            className={errors.name ? 'error' : ''}
            placeholder="Prénom et nom"
            autoComplete="name"
          />
          {errors.name && <span className="auth-error">{errors.name}</span>}
        </div>

        <div className="auth-field">
          <label htmlFor="email">Adresse e-mail</label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            className={errors.email ? 'error' : ''}
            placeholder="vous@exemple.com"
            autoComplete="email"
          />
          {errors.email && <span className="auth-error">{errors.email}</span>}
        </div>

        <div className="auth-field">
          <label htmlFor="password">Mot de passe</label>
          <input
            id="password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            className={errors.password ? 'error' : ''}
            placeholder="Au moins 8 caractères"
            autoComplete="new-password"
          />
          {errors.password && <span className="auth-error">{errors.password}</span>}
          {form.password && (
            <ul className="auth-rules">
              {rules.map((rule) => (
                <li key={rule.label} className={rule.ok ? 'ok' : ''}>
                  {rule.ok ? <FaCheck /> : <FaTimes />} {rule.label}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="auth-field">
          <label htmlFor="confirm">Confirmer le mot de passe</label>
          <input
            id="confirm"
            name="confirm"
            type="password"
            value={form.confirm}
            onChange={handleChange}
            className={errors.confirm ? 'error' : ''}
            autoComplete="new-password"
          />
          {errors.confirm && <span className="auth-error">{errors.confirm}</span>}
        </div>

        <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
          {submitting ? 'Création...' : 'Créer un compte'}
        </button>

        <p className="auth-terms">
          En créant un compte, vous acceptez les <a href="#!">Conditions d'utilisation</a> et la{' '}
          <a href="#!">Politique de confidentialité</a> d'Amazoom.
        </p>

        <p className="auth-switch">
          Vous avez déjà un compte ?{' '}
          <Link to="/login" className="link">
            Identifiez-vous
          </Link>
        </p>
      </form>
    </div>
  );
}
