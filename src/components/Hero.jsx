import { useState, useEffect } from 'react';
import InteractiveNeuralCanvas from './InteractiveNeuralCanvas';

export default function Hero() {
  const [displayName, setDisplayName] = useState('');
  const fullName = 'Madhulika Rao';

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setDisplayName(fullName.slice(0, index + 1));
      index++;
      if (index >= fullName.length) {
        clearInterval(interval);
      }
    }, 130); // 130ms typing velocity
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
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
    <section id="home" className="hero-section">
      <InteractiveNeuralCanvas />
      <div className="hero-container">
        <div className="hero-content">
          <div className="status-tag">
            <span className="status-pulse"></span>
            Available for Opportunities
          </div>
          
          <h1 className="hero-title animate-fade-in">
            <span className="gradient-text">{displayName}</span>
            <span className="typing-cursor">|</span>
          </h1>
          
          <p className="hero-subtitle">
            Final-year Computer Science student and Full Stack Developer exploring Generative AI to build intelligent, scalable, and user-focused applications.
          </p>
          
          <div className="hero-actions">
            <button className="btn btn-primary" onClick={() => scrollToSection('projects')}>
              View My Work
            </button>
            <button className="btn btn-secondary" onClick={() => scrollToSection('contact')}>
              Let's Connect
            </button>
            <button className="btn btn-cyan" onClick={() => scrollToSection('contact')}>
              Download Resume
            </button>
          </div>
        </div>

        {/* Empty space for full exposure of background neural canvas interactions */}
        <div className="hero-visual-space-holder"></div>
      </div>

      <style>{`
        .hero-section {
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding: 120px 8% 80px 8%;
          position: relative;
          z-index: 2;
          overflow: hidden;
          margin-bottom: -50px;
        }

        .hero-container {
          max-width: 1400px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 60px;
          align-items: center;
          width: 100%;
        }

        .hero-content {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          text-align: left;
        }

        .status-tag {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(139, 92, 246, 0.1);
          border: 1px solid rgba(139, 92, 246, 0.2);
          padding: 6px 14px;
          border-radius: 20px;
          font-family: var(--font-heading);
          font-weight: 500;
          font-size: 0.85rem;
          color: #a78bfa;
          margin-bottom: 24px;
          letter-spacing: 0.02em;
        }

        .status-pulse {
          width: 8px;
          height: 8px;
          background-color: var(--accent-secondary);
          border-radius: 50%;
          display: inline-block;
          box-shadow: 0 0 10px var(--accent-secondary);
          animation: pulse 1.8s infinite;
        }

        @keyframes pulse {
          0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(0, 245, 255, 0.7); }
          70% { transform: scale(1); box-shadow: 0 0 0 8px rgba(0, 245, 255, 0); }
          100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(0, 245, 255, 0); }
        }

        .hero-title {
          font-size: clamp(2.5rem, 5vw, 3.8rem);
          line-height: 1.15;
          margin-bottom: 20px;
          font-weight: 900;
        }

        .hero-subtitle {
          font-size: 1.15rem;
          color: var(--text-muted);
          line-height: 1.6;
          margin-bottom: 40px;
          max-width: 600px;
        }

        .hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 15px;
        }

        .hero-visual-wrapper {
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .hero-visual-card {
          width: 100%;
          max-width: 460px;
          height: 460px;
          border-radius: 24px;
          background: rgba(14, 18, 34, 0.45);
          border: 1px solid var(--border-color);
          position: relative;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.3);
          overflow: hidden;
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
        }

        .hero-visual-card:hover {
          border-color: var(--border-cyan-glow);
          box-shadow: 0 25px 60px rgba(0, 245, 255, 0.08);
        }

        /* Floating Overlays */
        .visual-overlay-card {
          position: absolute;
          background: rgba(14, 18, 34, 0.85);
          border: 1px solid var(--border-color);
          border-radius: 12px;
          padding: 12px 18px;
          display: flex;
          align-items: center;
          gap: 12px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.4);
          z-index: 5;
          pointer-events: none;
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          transition: transform 0.3s ease;
        }

        .hero-visual-card:hover .visual-overlay-card {
          transform: scale(1.03);
        }

        .visual-overlay-card.top-left {
          top: 30px;
          left: 20px;
          border-left: 3px solid var(--accent-primary);
        }

        .visual-overlay-card.bottom-right {
          bottom: 40px;
          right: 20px;
          border-right: 3px solid var(--accent-secondary);
        }

        .overlay-icon {
          width: 36px;
          height: 36px;
          border-radius: 8px;
          background: rgba(139, 92, 246, 0.15);
          color: var(--accent-primary);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .overlay-icon.secondary {
          background: rgba(0, 245, 255, 0.15);
          color: var(--accent-secondary);
        }

        .overlay-details {
          display: flex;
          flex-direction: column;
        }

        .overlay-title {
          font-family: var(--font-heading);
          font-weight: 700;
          font-size: 0.85rem;
          color: var(--text-main);
        }

        .overlay-subtitle {
          font-size: 0.72rem;
          color: var(--text-muted);
        }

        .text-cyan {
          color: var(--accent-secondary);
        }

        .neural-center-core {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 50px;
          height: 50px;
          pointer-events: none;
          z-index: 2;
        }

        .core-glow {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(0,245,255,0.4) 0%, rgba(139,92,246,0) 70%);
          animation: corePulse 3s infinite ease-in-out;
        }

        .core-particle {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: var(--accent-secondary);
          box-shadow: 0 0 15px var(--accent-secondary);
        }

        @keyframes corePulse {
          0%, 100% { transform: scale(0.8); opacity: 0.5; }
          50% { transform: scale(1.4); opacity: 1; }
        }

        .canvas-instruction {
          position: absolute;
          bottom: 12px;
          left: 0;
          width: 100%;
          text-align: center;
          font-size: 0.75rem;
          color: var(--text-dim);
          pointer-events: none;
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }

        /* Tablet and Mobile Responsiveness */
        @media (max-width: 991px) {
          .hero-container {
            grid-template-columns: 1fr;
            gap: 50px;
            text-align: center;
          }

          .hero-content {
            align-items: center;
            text-align: center;
          }

          .hero-actions {
            justify-content: center;
          }

          .hero-visual-wrapper {
            order: -1; /* visual on top for tablet/mobile */
          }
        }

        @media (max-width: 576px) {
          .hero-section {
            padding: 100px 5% 50px 5%;
          }

          .hero-actions {
            flex-direction: column;
            width: 100%;
            gap: 12px;
          }

          .hero-actions .btn {
            width: 100%;
          }

          .hero-visual-card {
            height: 350px;
          }

          .visual-overlay-card.top-left {
            top: 20px;
            left: 10px;
          }

          .visual-overlay-card.bottom-right {
            bottom: 20px;
            right: 10px;
          }
        }

        .typing-cursor {
          color: var(--accent-secondary);
          animation: blink 0.75s step-end infinite;
          font-weight: 300;
          margin-left: 2px;
        }

        @keyframes blink {
          from, to { color: transparent }
          50% { color: var(--accent-secondary) }
        }
      `}</style>
    </section>
  );
}
