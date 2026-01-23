import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useMemo, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import logo from '../assets/wefund-logo.png';

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const isScrollLanding = location.pathname === '/';
  const [activeSection, setActiveSection] = useState('home');

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  useEffect(() => {
    if (!isScrollLanding) return;

    const sectionIds = ['home', 'browse', 'donations', 'about'];
    let observer;
    let attempts = 0;
    let cancelled = false;

    const setupObserver = () => {
      if (cancelled) return;
      const sections = sectionIds
        .map((id) => document.getElementById(id))
        .filter(Boolean);

      if (sections.length === 0) {
        attempts += 1;
        if (attempts < 6) {
          requestAnimationFrame(setupObserver);
        }
        return;
      }

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(entry.target.id);
            }
          });
        },
        { rootMargin: '-35% 0px -55% 0px' }
      );

      sections.forEach((section) => observer.observe(section));
    };

    setupObserver();

    return () => {
      cancelled = true;
      if (observer) observer.disconnect();
    };
  }, [isScrollLanding]);

  const navTargets = useMemo(
    () => [
      {
        id: 'home',
        label: 'Home',
        to: '/',
        icon: 'M4 10.5L12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9.5z'
      },
      {
        id: 'browse',
        label: 'Browse',
        to: '/#browse',
        icon: 'M4 6a2 2 0 0 1 2-2h5v5H4V6zm0 6h7v8H6a2 2 0 0 1-2-2v-6zm9-8h5a2 2 0 0 1 2 2v3h-7V4zm0 8h7v6a2 2 0 0 1-2 2h-5v-8z'
      },
      {
        id: 'donations',
        label: 'Donations',
        to: '/#donations',
        icon: 'M4 6h16a1 1 0 0 1 1 1v4H3V7a1 1 0 0 1 1-1zm-1 7h18v4a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-4zm4 2h4v2H7v-2z',
        requireUser: true
      },
      {
        id: 'about',
        label: 'About',
        to: '/#about',
        icon: 'M12 3a9 9 0 1 1-0.001 18.001A9 9 0 0 1 12 3zm0 4.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zm-1.5 4.3h3V17h-3v-5.2z'
      }
    ],
    []
  );

  const renderNavLink = (item) => {
    const isActive = activeSection === item.id;
    const className = `nav-link${isScrollLanding && isActive ? ' is-active' : ''}`;

    if (isScrollLanding) {
      return (
        <a
          key={item.id}
          href={`#${item.id}`}
          className={className}
          aria-current={isActive ? 'page' : undefined}
          onClick={(event) => {
            event.preventDefault();
            const target = document.getElementById(item.id);
            if (target) {
              target.scrollIntoView({ behavior: 'smooth', block: 'start' });
              if (window.history?.replaceState) {
                window.history.replaceState(null, '', `#${item.id}`);
              }
            }
          }}
        >
          <svg className="nav-icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d={item.icon} fill="currentColor" />
          </svg>
          {item.label}
        </a>
      );
    }

    return (
      <Link key={item.id} to={item.to} className="nav-link">
        <svg className="nav-icon" viewBox="0 0 24 24" aria-hidden="true">
          <path d={item.icon} fill="currentColor" />
        </svg>
        {item.label}
      </Link>
    );
  };

  return (
    <nav className="navbar">
      <div className="nav-inner">
        <Link to="/" className="logo">
          <img src={logo} alt="weFund logo" />
        </Link>
        <div className="nav-links">
          {navTargets
            .filter((item) => isScrollLanding || !item.requireUser || user)
            .map((item) => renderNavLink(item))}
          <Link to="/start-campaign" className="nav-link nav-cta">
            <svg className="nav-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 3l2.3 4.7 5.2.7-3.8 3.7.9 5.3-4.6-2.4-4.6 2.4.9-5.3L4.5 8.4l5.2-.7L12 3z" fill="currentColor" />
            </svg>
            Start campaign
          </Link>
          {isAdmin && (
            <Link to="/admin" className="nav-link">
              <svg className="nav-icon" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 3l7 3v6c0 4.4-3 7.9-7 9-4-1.1-7-4.6-7-9V6l7-3zm0 5a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm0 6c-2.3 0-4.3 1.2-4.3 2.7V18h8.6v-1.3c0-1.5-2-2.7-4.3-2.7z" fill="currentColor" />
              </svg>
              Admin
            </Link>
          )}
          {!user && (
            <Link to="/login" className="nav-link">
              <svg className="nav-icon" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M10 5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2v-3h2v3h7V5h-7v3h-2V5zm-5 7l4-4v3h7v2H9v3l-4-4z" fill="currentColor" />
              </svg>
              Login
            </Link>
          )}
          {!user && (
            <Link to="/register" className="nav-link">
              <svg className="nav-icon" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 12a4 4 0 1 0-0.001-8.001A4 4 0 0 0 12 12zm-7 8a7 7 0 0 1 14 0H5zm14-8h-2v-2h-2v2h-2v2h2v2h2v-2h2v-2z" fill="currentColor" />
              </svg>
              Register
            </Link>
          )}
          {user && (
            <Link to="/notifications" className="nav-link" aria-label="Notifications">
              <svg className="nav-icon" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M12 22a2.4 2.4 0 0 0 2.2-1.6h-4.4A2.4 2.4 0 0 0 12 22zm6.8-6V11a6.8 6.8 0 0 0-4.4-6.4V4a2.4 2.4 0 0 0-4.8 0v.6A6.8 6.8 0 0 0 5.2 11v5L3 18.2v1.1h18v-1.1L18.8 16z"
                  fill="currentColor"
                />
              </svg>
            </Link>
          )}
          {user && (
            <button className="btn btn-secondary nav-logout" onClick={handleLogout} aria-label="Logout">
              <svg className="nav-icon" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4v-2h3V6h-3V4zm-3 4l5 4-5 4v-3H4v-2h8V8z" fill="currentColor" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
