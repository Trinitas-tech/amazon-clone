import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { useToast } from '../context/ToastContext';
import './Auth.css';

export default function Login() {
  const navigate = useNavigate();
  const { showToast } = useToast();

  // Formulaire contrôlé
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const newErrors = {};
    if (!form.email.trim()) newErrors.email = 'Veuillez saisir votre adresse e-mail.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = 'Adresse e-mail invalide.';
    if (!form.password) newErrors.password = 'Veuillez saisir votre mot de passe.';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    // Pas de vraie authentification : on simule un délai puis on redirige
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      showToast(`Bienvenue, ${form.email} ! (connexion simulée)`);
      navigate('/');
    }, 800);
  };

  return (
    <div className="auth-page">
      <Link to="/" className="auth-logo">
        amazoom
      </Link>

      <form className="auth-card card" onSubmit={handleSubmit} noValidate>
        <h1>S'identifier</h1>

        <div className="auth-field">
          <label htmlFor="email">Adresse e-mail</label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            className={errors.email ? 'error' : ''}
            autoComplete="email"
            placeholder="vous@exemple.com"
          />
          {errors.email && <span className="auth-error">{errors.email}</span>}
        </div>

        <div className="auth-field">
          <div className="auth-label-row">
            <label htmlFor="password">Mot de passe</label>
            <a href="#!" className="link">
              Mot de passe oublié ?
            </a>
          </div>
          <div className="auth-password">
            <input
              id="password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              value={form.password}
              onChange={handleChange}
              className={errors.password ? 'error' : ''}
              autoComplete="current-password"
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>
          {errors.password && <span className="auth-error">{errors.password}</span>}
        </div>

        <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
          {submitting ? 'Connexion...' : 'Connexion'}
        </button>

        <p className="auth-terms">
          En continuant, vous acceptez les <a href="#!">Conditions d'utilisation</a> et la{' '}
          <a href="#!">Politique de confidentialité</a> d'Amazoom.
        </p>

        <label className="auth-checkbox">
          <input type="checkbox" defaultChecked /> Rester connecté
        </label>
      </form>

      <div className="auth-separator">
        <span>Nouveau sur Amazoom ?</span>
      </div>
      <Link to="/register" className="btn btn-outline auth-alt">
        Créer votre compte Amazoom
      </Link>
    </div>
  );
}
