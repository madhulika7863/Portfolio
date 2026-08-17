import { useState, useEffect } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Skills', id: 'skills' },
    { label: 'Projects', id: 'projects' },
    { label: 'Education', id: 'education' },
    { label: 'Contact', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map(item => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && scrollPosition >= section.offsetTop) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of sticky navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header className="navbar-header">
      <div className="navbar-container">

        {/* Mobile Hamburger Button */}
        <button 
          className={`hamburger ${isOpen ? 'active' : ''}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Navigation Menu"
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>

        {/* Navigation Menu */}
        <nav className={`nav-menu ${isOpen ? 'open' : ''}`}>
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.id);
              }}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#resume"
            className="btn btn-cyan mobile-resume-btn"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('contact');
            }}
          >
            Resume
          </a>
        </nav>

        {/* Desktop Resume Button */}
        <div className="navbar-right">
          <a
            href="#resume"
            className="btn btn-cyan btn-sm"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('contact'); // Scrolls to contact or resume section
            }}
          >
            Resume
          </a>
        </div>
      </div>

      <style>{`
        .navbar-header {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 80px;
          background: rgba(7, 9, 19, 0.7);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-bottom: 1px solid var(--border-color);
          z-index: 1000;
          transition: var(--transition-normal);
        }

        .navbar-container {
          max-width: 1400px;
          height: 100%;
          margin: 0 auto;
          padding: 0 8%;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }

        .navbar-right {
          position: absolute;
          right: 8%;
        }

        .logo {
          font-family: var(--font-heading);
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--text-main);
          text-decoration: none;
          letter-spacing: -0.03em;
        }

        .logo-dot {
          color: var(--accent-secondary);
        }

        .nav-menu {
          display: flex;
          align-items: center;
          gap: 30px;
        }

        .nav-link {
          font-family: var(--font-heading);
          font-size: 0.95rem;
          font-weight: 500;
          color: var(--text-muted);
          text-decoration: none;
          position: relative;
          padding: 8px 0;
          transition: var(--transition-fast);
        }

        .nav-link:hover, .nav-link.active {
          color: var(--text-main);
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 2px;
          background: var(--accent-gradient);
          transition: var(--transition-normal);
        }

        .nav-link:hover::after, .nav-link.active::after {
          width: 100%;
        }

        .btn-sm {
          padding: 8px 20px;
          font-size: 0.85rem;
        }

        .mobile-resume-btn {
          display: none;
        }

        /* Mobile Styles */
        .hamburger {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          flex-direction: column;
          gap: 6px;
          z-index: 1001;
        }

        .hamburger .bar {
          display: block;
          width: 25px;
          height: 2px;
          background-color: var(--text-main);
          transition: var(--transition-normal);
        }

        @media (max-width: 991px) {
          .navbar-container {
            padding: 0 5%;
            justify-content: flex-end;
          }

          .hamburger {
            display: flex;
            position: absolute;
            right: 5%;
          }

          .hamburger.active .bar:nth-child(1) {
            transform: translateY(8px) rotate(45deg);
          }

          .hamburger.active .bar:nth-child(2) {
            opacity: 0;
          }

          .hamburger.active .bar:nth-child(3) {
            transform: translateY(-8px) rotate(-45deg);
          }

          .nav-menu {
            position: fixed;
            top: 0;
            right: -100%;
            width: 80%;
            max-width: 320px;
            height: 100vh;
            background: rgba(14, 18, 34, 0.98);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            border-left: 1px solid var(--border-color);
            flex-direction: column;
            justify-content: center;
            align-items: center;
            gap: 40px;
            transition: var(--transition-slow);
            box-shadow: -10px 0 30px rgba(0, 0, 0, 0.5);
          }

          .nav-menu.open {
            right: 0;
          }

          .nav-link {
            font-size: 1.2rem;
          }

          .mobile-resume-btn {
            display: inline-flex;
            width: 80%;
            margin-top: 10px;
          }

          .navbar-right {
            display: none;
          }
        }
      `}</style>
    </header>
  );
}
