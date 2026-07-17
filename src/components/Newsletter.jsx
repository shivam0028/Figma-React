import { useState, useCallback } from 'react';
import './Newsletter.css';

function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail('');
      setTimeout(() => setSubmitted(false), 4000);
    }
  }, [email]);

  return (
    <section className="newsletter-section" aria-label="Newsletter">
      <div className="container">
        <div className="newsletter-card reveal reveal-scale">
          <div className="newsletter-blob" aria-hidden="true" />
          <h2 className="reveal reveal-up delay-100">
            Subscribe to
            <br />
            our newsletter
          </h2>
          <p className="reveal reveal-up delay-200">
            To make sure you stay up to date with our latest news and announcements.
          </p>

          {submitted ? (
            <div className="newsletter-success anim-fade-slide-in">
              <span className="success-icon">✓</span>
              <span>Thanks for subscribing! Check your inbox.</span>
            </div>
          ) : (
            <form
              className="newsletter-form reveal reveal-up delay-300"
              onSubmit={handleSubmit}
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                aria-label="Email address"
                autoComplete="email"
              />
              <button type="submit" className="newsletter-btn">
                Subscribe Now
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export default Newsletter;
