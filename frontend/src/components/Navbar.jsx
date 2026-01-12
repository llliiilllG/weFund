import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import logo from '../assets/wefund-logo.png';

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}>
        <img src={logo} alt="weFund logo" style={{ height: '48px' }} />
      </Link>
      <div className="nav-links">
        <Link to="/">Home</Link>
        {user && <Link to="/dashboard">Dashboard</Link>}
        <Link to="/browse">Browse</Link>
        <Link to="/start-campaign">Start campaign</Link>
        {user && <Link to="/my-donations">My Donations</Link>}
        {isAdmin && <Link to="/admin">Admin</Link>}
        {!user && <Link to="/login">Login</Link>}
        {!user && <Link to="/register">Register</Link>}
        {user && (
          <button className="btn btn-secondary" onClick={handleLogout} style={{ marginLeft: '1rem' }}>
            Logout
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
