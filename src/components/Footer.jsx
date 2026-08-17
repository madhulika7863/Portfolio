export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="portfolio-footer">
      <div className="footer-container">
        <div className="footer-left">
          <span className="footer-logo">Madhulika<span className="logo-dot">.</span></span>
          <p className="footer-tagline">Building with code. Exploring with AI.</p>
        </div>

        <div className="footer-socials">
          <a 
            href="mailto:mdhtanu@gmail.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="footer-social-link" 
            aria-label="Email"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
              <polyline points="22,6 12,13 2,6"></polyline>
            </svg>
          </a>
          <a 
            href="https://github.com/madhulika7863" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="footer-social-link" 
            aria-label="GitHub"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
            </svg>
          </a>
          <a 
            href="https://www.linkedin.com/in/madhulika-rao/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="footer-social-link" 
            aria-label="LinkedIn"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
              <rect x="2" y="9" width="4" height="12"></rect>
              <circle cx="4" cy="4" r="2"></circle>
            </svg>
          </a>
        </div>

        <div className="footer-right">
          <p className="copyright">&copy; {currentYear} Madhulika Rao. All rights reserved.</p>
        </div>
      </div>

      <style>{`
        .portfolio-footer {
          border-top: 1px solid var(--border-color);
          background: #060813;
          padding: 40px 8%;
          position: relative;
          z-index: 2;
        }

        .footer-container {
          max-width: 1400px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 25px;
        }

        .footer-left {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .footer-logo {
          font-family: var(--font-heading);
          font-size: 1.3rem;
          font-weight: 800;
          color: var(--text-main);
          letter-spacing: -0.03em;
          margin-bottom: 4px;
        }

        .logo-dot {
          color: var(--accent-secondary);
        }

        .footer-tagline {
          font-size: 0.85rem;
          color: var(--text-muted);
        }

        .footer-socials {
          display: flex;
          gap: 15px;
        }

        .footer-social-link {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-color);
          color: var(--text-muted);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: var(--transition-fast);
          text-decoration: none;
        }

        .footer-social-link:hover {
          background: rgba(139, 92, 246, 0.1);
          border-color: var(--accent-primary);
          color: var(--text-main);
          transform: translateY(-2px);
          box-shadow: 0 4px 10px var(--accent-primary-glow);
        }

        .footer-right {
          font-size: 0.82rem;
          color: var(--text-dim);
        }

        @media (max-width: 768px) {
          .footer-container {
            flex-direction: column;
            text-align: center;
            align-items: center;
            gap: 20px;
          }

          .footer-left {
            align-items: center;
          }
        }
      `}</style>
    </footer>
  );
}
