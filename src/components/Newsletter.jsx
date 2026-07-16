import { useState } from 'react';
import './Newsletter.css';

function Newsletter() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      alert('Thanks for subscribing!');
      setEmail('');
    }
  };

  return (
    <section className="newsletter-section">
      <div className="container">
        <div className="newsletter-card reveal reveal-scale">
          <div className="newsletter-blob"></div>
          <h2 className="reveal reveal-up delay-100">
            Subscribe to
            <br />
            our newsletter
          </h2>
          <p className="reveal reveal-up delay-200">
            To make sure you stay up to date with our latest news and announcements.
          </p>
          <form className="newsletter-form reveal reveal-up delay-300" onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="newsletter-btn">
              Subscribe Now
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Newsletter;
