import { useState } from 'react';
import './Testimonials.css';
import { reviews } from '../data';

function Testimonials() {
  const [active, setActive] = useState(0);

  const handlePrev = () => {
    setActive((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActive((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  const current = reviews[active];

  return (
    <section className="testimonials-section" id="testimonials">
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
                key={active}
                src={current.avatar}
                alt={current.name}
                className="featured-avatar anim-fade-slide-in"
              />
            </div>
            <div className="testimonial-side-avatars">
              {reviews.map((rev, idx) => (
                <img
                  key={rev.id}
                  src={rev.avatar}
                  alt={rev.name}
                  className={`side-av ${idx === active ? 'active' : ''}`}
                  onClick={() => setActive(idx)}
                />
              ))}
            </div>
          </div>

          <div className="testimonial-featured-right">
            <div className="featured-quote-mark">&ldquo;</div>
            <p key={active} className="featured-text anim-fade-slide-in">{current.text}</p>
            <div className="featured-quote-end">&rdquo;</div>
            <div key={active} className="featured-author anim-fade-slide-in">
              <h4>{current.name}</h4>
              <span>{current.role}</span>
            </div>
            <div className="testimonial-nav">
              <button className="nav-arrow" onClick={handlePrev} aria-label="Previous">&larr;</button>
              <button className="nav-arrow" onClick={handleNext} aria-label="Next">&rarr;</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
