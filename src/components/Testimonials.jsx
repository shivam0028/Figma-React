import { useState, useCallback } from 'react';
import './Testimonials.css';
import { reviews } from '../data';

function Testimonials() {
  const [active, setActive] = useState(0);

  const handlePrev = useCallback(() => {
    setActive((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  }, []);

  const handleNext = useCallback(() => {
    setActive((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  }, []);

  const current = reviews[active];

  const handleAvatarKeyDown = useCallback((e, idx) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setActive(idx);
    }
  }, []);

  return (
    <section className="testimonials-section" id="testimonials" aria-label="Testimonials">
      <div className="container">
        <div className="testimonials-header">
          <h2 className="reveal reveal-up">
            What our customers
            <br />
            say <span className="green-accent">About Us</span>
          </h2>
        </div>

        <div className="testimonial-featured reveal reveal-up delay-200">
          <div className="testimonial-featured-left">
            <div className="featured-avatar-wrapper">
              <img
                key={`avatar-${active}`}
                src={current.avatar}
                alt={`Photo of ${current.name}`}
                className="featured-avatar anim-fade-slide-in"
              />
            </div>
            <div className="testimonial-side-avatars" role="tablist" aria-label="Select testimonial">
              {reviews.map((rev, idx) => (
                <img
                  key={rev.id}
                  src={rev.avatar}
                  alt={`Select ${rev.name}'s testimonial`}
                  className={`side-av ${idx === active ? 'active' : ''}`}
                  onClick={() => setActive(idx)}
                  onKeyDown={(e) => handleAvatarKeyDown(e, idx)}
                  role="tab"
                  tabIndex={0}
                  aria-selected={idx === active}
                />
              ))}
            </div>
          </div>

          <div className="testimonial-featured-right">
            <div className="featured-quote-mark" aria-hidden="true">&ldquo;</div>
            <p key={`text-${active}`} className="featured-text anim-fade-slide-in">{current.text}</p>
            <div className="featured-quote-end" aria-hidden="true">&rdquo;</div>
            <div key={`author-${active}`} className="featured-author anim-fade-slide-in">
              <h4>{current.name}</h4>
              <span>{current.role}</span>
            </div>
            <div className="testimonial-stars" aria-label="5 out of 5 stars">
              {'★★★★★'.split('').map((star, i) => (
                <span key={i} className="star">{star}</span>
              ))}
            </div>
            <div className="testimonial-nav">
              <button className="nav-arrow" onClick={handlePrev} aria-label="Previous testimonial">&larr;</button>
              <button className="nav-arrow" onClick={handleNext} aria-label="Next testimonial">&rarr;</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
