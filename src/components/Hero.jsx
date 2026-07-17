import './Hero.css';
import avatar1 from '../assets/avatar1.png';
import avatar2 from '../assets/avatar2.png';
import avatar3 from '../assets/avatar3.png';
import avatar4 from '../assets/avatar4.png';
import avatar5 from '../assets/avatar5.png';

function Hero() {
  return (
    <section className="hero" id="home" aria-label="Hero">
      {/* Decorative shapes */}
      <div className="hero-decor tri-1 reveal reveal-scale delay-500" aria-hidden="true" />
      <div className="hero-decor tri-2 reveal reveal-scale delay-600" aria-hidden="true" />
      <div className="hero-decor tri-3 reveal reveal-scale delay-700" aria-hidden="true" />
      <div className="hero-decor blob-purple reveal reveal-scale delay-400" aria-hidden="true" />

      <div className="container hero-content">
        {/* Floating avatars */}
        <div className="floating-avatars" aria-hidden="true">
          <div className="float-avatar-wrap av-1 reveal reveal-scale delay-300">
            <img src={avatar1} alt="" className="float-avatar" loading="eager" />
          </div>
          <div className="float-avatar-wrap av-2 reveal reveal-scale delay-400">
            <img src={avatar2} alt="" className="float-avatar" loading="eager" />
          </div>
          <div className="float-avatar-wrap av-3 reveal reveal-scale delay-500">
            <img src={avatar3} alt="" className="float-avatar" loading="eager" />
          </div>
          <div className="float-avatar-wrap av-4 reveal reveal-scale delay-600">
            <img src={avatar4} alt="" className="float-avatar" loading="eager" />
          </div>
          <div className="float-avatar-wrap av-5 reveal reveal-scale delay-700">
            <img src={avatar5} alt="" className="float-avatar" loading="eager" />
          </div>
        </div>

        <div className="hero-text-block">
          <h1 className="hero-title reveal reveal-up">
            We are <span className="highlight">thinkers</span> and
            <br />
            we're <span className="highlight">changing</span> the
            <br />
            <span className="highlight green-text">Status Quo</span> with
            <span className="hero-blob-inline" aria-hidden="true" />
          </h1>

          <p className="hero-subtitle reveal reveal-up delay-200">
            We are expert strategists, designers, communicators, and researchers. Together,
            we build big impact through intelligent design and cutting-edge technology.
          </p>

          <div className="hero-cta-row reveal reveal-up delay-350">
            <button className="btn-primary">Get Started</button>
            <button className="btn-outline">Learn More</button>
          </div>

          <div className="hero-avatars-stack reveal reveal-up delay-500">
            <div className="stacked-avatars">
              <img src={avatar1} alt="Happy client" loading="lazy" />
              <img src={avatar2} alt="Happy client" loading="lazy" />
              <img src={avatar3} alt="Happy client" loading="lazy" />
              <img src={avatar4} alt="Happy client" loading="lazy" />
            </div>
            <span className="avatar-count">500+ Happy Clients</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
