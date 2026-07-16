import './Progress.css';
import teamImg from '../assets/team.png';
import avatar1 from '../assets/avatar1.png';
import avatar4 from '../assets/avatar4.png';

function Progress() {
  return (
    <section className="progress-section">
      <div className="container progress-inner">
        <div className="progress-img-block reveal reveal-left">
          <div className="progress-img-wrapper">
            <img src={teamImg} alt="team collaborating" className="progress-photo" />
          </div>
          <div className="progress-decor-tri reveal reveal-scale delay-300"></div>
        </div>

        <div className="progress-text-block">
          <div className="progress-mini-avatars reveal reveal-scale">
            <img src={avatar1} alt="" className="mini-av" />
            <img src={avatar4} alt="" className="mini-av" />
          </div>
          <h2 className="reveal reveal-up delay-100">
            See how we can
            <br />
            help you <span className="green-accent">progress</span>
          </h2>
          <p className="reveal reveal-up delay-250">
            We go far beyond designing attractive sites and products. We create
            experiences that impact, convert and take your brand to the next
            level. From concept to launch, we ensure your digital presence
            truly stands out and delivers real results.
          </p>
          <button className="btn-primary reveal reveal-up delay-400">Explore Our Work</button>
        </div>
      </div>
    </section>
  );
}

export default Progress;
