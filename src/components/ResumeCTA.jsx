export default function ResumeCTA() {
  // Easily replaceable Google Drive resume link or local path placeholder
  const resumeUrl = 'https://drive.google.com/file/d/1_placeholder_madhulika_rao_resume/view?usp=sharing';

  return (
    <section className="resume-cta-section">
      <div className="resume-cta-container premium-card">
        <div className="resume-cta-glow"></div>
        <div className="resume-cta-content">
          <h2 className="resume-cta-title">Want to know more about my journey?</h2>
          <p className="resume-cta-subtitle">
            Download my comprehensive resume to view my full academic course record, technical projects details, and certifications history.
          </p>
          <a 
            href={resumeUrl} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn btn-primary btn-resume-download"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="download-icon">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
            Download Resume
          </a>
        </div>
      </div>

      <style>{`
        .resume-cta-section {
          padding: 60px 8%;
          max-width: 1400px;
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }

        .resume-cta-container {
          position: relative;
          overflow: hidden;
          text-align: center;
          padding: 60px 40px;
          border-color: var(--border-cyan-glow);
          background: linear-gradient(135deg, rgba(14, 18, 34, 0.8) 0%, rgba(22, 28, 51, 0.4) 100%);
        }

        .resume-cta-glow {
          position: absolute;
          width: 300px;
          height: 300px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(0, 245, 255, 0.15) 0%, rgba(0, 0, 0, 0) 70%);
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          pointer-events: none;
          filter: blur(40px);
          z-index: 0;
        }

        .resume-cta-content {
          position: relative;
          z-index: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          max-width: 700px;
          margin: 0 auto;
        }

        .resume-cta-title {
          font-size: 2rem;
          font-weight: 800;
          margin-bottom: 15px;
          color: var(--text-main);
        }

        .resume-cta-subtitle {
          font-size: 1rem;
          line-height: 1.6;
          color: var(--text-muted);
          margin-bottom: 30px;
        }

        .btn-resume-download {
          padding: 14px 32px;
          font-size: 1rem;
          box-shadow: 0 0 25px rgba(139, 92, 246, 0.35);
        }

        .download-icon {
          transition: transform 0.3s ease;
        }

        .btn-resume-download:hover .download-icon {
          transform: translateY(2px);
        }

        @media (max-width: 768px) {
          .resume-cta-section {
            padding: 40px 5%;
          }

          .resume-cta-container {
            padding: 40px 20px;
          }

          .resume-cta-title {
            font-size: 1.6rem;
          }
        }
      `}</style>
    </section>
  );
}
