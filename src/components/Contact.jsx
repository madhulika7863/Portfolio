import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus({ type: 'error', message: 'Please fill out all form fields.' });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: '', message: '' });

    // Simulate API form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setStatus({ 
        type: 'success', 
        message: 'Thank you! Your message has been sent successfully. I will get back to you shortly.' 
      });
      setFormData({ name: '', email: '', message: '' });
    }, 1500);
  };

  const contactInfo = [
    {
      label: 'Email Address',
      value: 'mdhtanu@gmail.com',
      href: 'mailto:mdhtanu@gmail.com',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
          <polyline points="22,6 12,13 2,6"></polyline>
        </svg>
      )
    },
    {
      label: 'GitHub Profile',
      value: 'github.com/madhulika7863',
      href: 'https://github.com/madhulika7863',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
        </svg>
      )
    },
    {
      label: 'LinkedIn Connection',
      value: 'linkedin.com/in/madhulika-rao',
      href: 'https://www.linkedin.com/in/madhulika-rao/', // Replaceable placeholder
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
          <rect x="2" y="9" width="4" height="12"></rect>
          <circle cx="4" cy="4" r="2"></circle>
        </svg>
      )
    },
    {
      label: 'Location',
      value: 'Gorakhpur, Uttar Pradesh, India',
      href: null,
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
          <circle cx="12" cy="10" r="3"></circle>
        </svg>
      )
    }
  ];

  return (
    <section id="contact" className="contact-section section">
      <div className="section-header">
        <h2 className="section-title"><span className="gradient-text">Let's Connect</span></h2>
        <div className="section-subtitle">Reach out for project collaborations or technical roles</div>
      </div>

      <div className="contact-grid">
        <div className="contact-info-col">
          <h3 className="contact-col-title">Get In Touch</h3>
          <p className="contact-info-desc">
            I am actively seeking software development, frontend/full-stack, and GenAI/AI application engineering opportunities. Let's build something intelligent together!
          </p>

          <div className="contact-methods">
            {contactInfo.map((info, index) => (
              <div key={index} className="contact-method-card premium-card">
                <div className="method-icon">{info.icon}</div>
                <div className="method-details">
                  <span className="method-label">{info.label}</span>
                  {info.href ? (
                    <a href={info.href} target="_blank" rel="noopener noreferrer" className="method-value link">
                      {info.value}
                    </a>
                  ) : (
                    <span className="method-value">{info.value}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="contact-form-col">
          <div className="premium-card form-card">
            <h3 className="contact-col-title">Send a Message</h3>
            
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="name" className="form-label">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email" className="form-label">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your email address"
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message" className="form-label">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="How can I help you? Write your message here..."
                  className="form-textarea"
                  rows="5"
                  required
                ></textarea>
              </div>

              {status.message && (
                <div className={`form-status ${status.type}`}>
                  {status.message}
                </div>
              )}

              <button 
                type="submit" 
                className="btn btn-primary btn-submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span className="spinner"></span>
                    Sending Message...
                  </>
                ) : (
                  <>
                    Send Message
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="22" y1="2" x2="11" y2="13"></line>
                      <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                    </svg>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      <style>{`
        .contact-section {
          padding-top: 100px;
          padding-bottom: 100px;
        }

        .contact-grid {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: 60px;
          align-items: flex-start;
        }

        .contact-col-title {
          font-size: 1.3rem;
          font-weight: 800;
          color: var(--text-main);
          margin-bottom: 18px;
        }

        .contact-info-desc {
          font-size: 1rem;
          line-height: 1.6;
          color: var(--text-muted);
          margin-bottom: 35px;
        }

        .contact-methods {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .contact-method-card {
          display: flex;
          align-items: center;
          gap: 20px;
          padding: 20px;
        }

        .contact-method-card:hover {
          border-color: var(--border-cyan-glow);
        }

        .method-icon {
          width: 42px;
          height: 42px;
          border-radius: 10px;
          background: rgba(139, 92, 246, 0.08);
          border: 1px solid rgba(139, 92, 246, 0.15);
          color: var(--accent-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .method-details {
          display: flex;
          flex-direction: column;
        }

        .method-label {
          font-size: 0.76rem;
          font-weight: 600;
          color: var(--text-dim);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 4px;
        }

        .method-value {
          font-size: 0.95rem;
          font-weight: 600;
          color: var(--text-secondary);
          text-decoration: none;
        }

        .method-value.link {
          transition: var(--transition-fast);
        }

        .method-value.link:hover {
          color: var(--accent-secondary);
        }

        /* Form styling */
        .form-card {
          padding: 40px;
          border-color: rgba(255, 255, 255, 0.05);
        }

        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .form-label {
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text-secondary);
          letter-spacing: 0.02em;
        }

        .form-input, .form-textarea {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--border-color);
          border-radius: 8px;
          padding: 12px 16px;
          color: var(--text-main);
          font-family: var(--font-body);
          font-size: 0.92rem;
          outline: none;
          transition: var(--transition-fast);
        }

        .form-input:focus, .form-textarea:focus {
          border-color: var(--accent-primary);
          background: rgba(139, 92, 246, 0.02);
          box-shadow: 0 0 15px var(--accent-primary-glow);
        }

        .btn-submit {
          padding: 14px 24px;
          font-size: 0.95rem;
          border-radius: 8px;
          margin-top: 10px;
          width: 100%;
        }

        .btn-submit:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .form-status {
          padding: 12px 16px;
          border-radius: 8px;
          font-size: 0.88rem;
          line-height: 1.5;
        }

        .form-status.success {
          background: rgba(16, 185, 129, 0.1);
          border: 1px solid rgba(16, 185, 129, 0.2);
          color: #34d399;
        }

        .form-status.error {
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.2);
          color: #f87171;
        }

        /* Spinner for loading state */
        .spinner {
          width: 18px;
          height: 18px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-top-color: #fff;
          border-radius: 50%;
          display: inline-block;
          animation: spin 0.8s linear infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        @media (max-width: 991px) {
          .contact-grid {
            grid-template-columns: 1fr;
            gap: 50px;
          }
        }

        @media (max-width: 576px) {
          .form-card {
            padding: 24px 20px;
          }
        }
      `}</style>
    </section>
  );
}
