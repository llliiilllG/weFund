const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="footer-title">weFund</span>
          <p className="footer-tagline">
            Empowering community-backed campaigns with trust and transparency.
          </p>
          <span className="footer-copy">© {year} weFund. All rights reserved.</span>
        </div>
        <div className="footer-section">
          <span className="footer-heading">Explore</span>
          <nav className="footer-links" aria-label="Footer">
            <a href="/browse">Browse campaigns</a>
            <a href="/start-campaign">Start a campaign</a>
            <a href="/dashboard">Dashboard</a>
            <a href="/about">About us</a>
            <a href="/help">Help</a>
            <a href="/privacy">Privacy policy</a>
          </nav>
        </div>
        <div className="footer-section">
          <span className="footer-heading">Social</span>
          <div className="footer-links">
            <a
              className="social-link"
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
            >
              <svg className="social-icon" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm10 2H7a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm-5 3.2a3.8 3.8 0 1 1 0 7.6 3.8 3.8 0 0 1 0-7.6zm0 1.6a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4zM18 6.4a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"
                  fill="currentColor"
                />
              </svg>
              Instagram
            </a>
            <a
              className="social-link"
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
            >
              <svg className="social-icon" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M13.5 9V7.1c0-.8.4-1.1 1.2-1.1h1.5V3h-2.1C11.6 3 10 4.5 10 6.7V9H8v3h2v9h3v-9h2.4l.4-3h-2.8z"
                  fill="currentColor"
                />
              </svg>
              Facebook
            </a>
            <a className="social-link" href="https://x.com" target="_blank" rel="noreferrer">
              <svg className="social-icon" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M4 3h3.4l4.4 6.1L17 3h3l-6 8.2L20 21h-3.4l-4.7-6.5L6.4 21H3.5l6.3-8.7L4 3z"
                  fill="currentColor"
                />
              </svg>
              X (Twitter)
            </a>
          </div>
        </div>
        <div className="footer-section">
          <span className="footer-heading">Contact</span>
          <div className="footer-meta">
            <span>Gaurav Koirala</span>
            <span>9869667433</span>
            <span>hello@wefund.local</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
