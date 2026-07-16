import './AboutCta.css';
import avatar2 from '../assets/avatar2.png';
import avatar3 from '../assets/avatar3.png';
import avatar5 from '../assets/avatar5.png';

function AboutCta() {
  return (
    <section className="about-cta" id="about">
      <div className="container about-cta-inner">
        <div className="about-cta-images reveal reveal-left">
          <div className="cta-circle-group">
            <div className="cta-avatar-wrap cta-av-1">
              <img src={avatar2} alt="creative team" className="cta-avatar" />
            </div>
            <div className="cta-avatar-wrap cta-av-2">
              <img src={avatar3} alt="creative team" className="cta-avatar" />
            </div>
            <div className="cta-avatar-wrap cta-av-3">
              <img src={avatar5} alt="creative team" className="cta-avatar" />
            </div>
          </div>
          <div className="cta-decor-triangle reveal reveal-scale delay-300"></div>
        </div>

        <div className="about-cta-text">
          <h2 className="reveal reveal-up">
            You <span className="green-accent">should</span> start
            <br />
            with us <span className="green-accent">today</span>
          </h2>
          <p className="reveal reveal-up delay-200">
            Join a network of forward-thinking creators and innovators who are shaping the digital future.
            We bring ideas to life with strategy, creativity, and relentless execution.
          </p>
          <button className="btn-primary reveal reveal-up delay-350">Get in Touch</button>
        </div>
      </div>
    </section>
  );
}

export default AboutCta;
