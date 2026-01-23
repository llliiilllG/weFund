import { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import googleLogo from '../assets/google.svg';
import facebookLogo from '../assets/facebook.svg';

const RegisterPage = () => {
  const { register, user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const googleAuthUrl = import.meta.env.VITE_GOOGLE_OAUTH_URL || 'https://accounts.google.com/signin';
  const facebookAuthUrl = import.meta.env.VITE_FACEBOOK_OAUTH_URL || 'https://www.facebook.com/login.php';

  if (user) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await register({
        name: form.name,
        email: form.email,
        password: form.password
      });
      navigate('/login', { state: { email: form.email, password: form.password, fromRegistration: true } });
    } catch (err) {
      const apiMessage =
        err.response?.data?.message ||
        (Array.isArray(err.response?.data?.errors) && err.response.data.errors[0]?.msg);
      setError(apiMessage || 'Unable to register');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-shell">
      <section className="auth-card">
        <h2 style={{ marginTop: 0 }}>Create your giving profile</h2>
        <p style={{ color: 'rgba(42, 36, 30, 0.7)', marginBottom: '2rem' }}>
          Share a few details so we can personalize your weFund experience.
        </p>
        <form onSubmit={handleSubmit}>
          <label>Name</label>
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <label>Email</label>
          <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          <label>Password</label>
          <input
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
            minLength={6}
          />
          {error && <p style={{ color: 'crimson' }}>{error}</p>}
          <button className="btn btn-primary" type="submit" disabled={loading} style={{ width: '100%' }}>
            {loading ? 'Creating...' : 'Register'}
          </button>
        </form>
        <div style={{ display: 'grid', gap: '0.75rem', marginTop: '1.25rem' }}>
          <div style={{ textAlign: 'center', color: 'rgba(42, 36, 30, 0.6)', fontWeight: 600 }}>or continue with</div>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <a
              className="btn btn-secondary"
              href={googleAuthUrl}
              style={{
                flex: 1,
                minWidth: '200px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.6rem',
                textDecoration: 'none'
              }}
            >
              <img src={googleLogo} alt="Google" width={20} height={20} />
              Google
            </a>
            <a
              className="btn btn-secondary"
              href={facebookAuthUrl}
              style={{
                flex: 1,
                minWidth: '200px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.6rem',
                textDecoration: 'none'
              }}
            >
              <img src={facebookLogo} alt="Facebook" width={20} height={20} />
              Facebook
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default RegisterPage;
