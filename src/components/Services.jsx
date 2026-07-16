import './Services.css';
import avatar1 from '../assets/avatar1.png';
import avatar3 from '../assets/avatar3.png';
import avatar4 from '../assets/avatar4.png';
import avatar5 from '../assets/avatar5.png';
import { serviceData } from '../data';

function Services() {
  return (
    <section className="services-section" id="services">
      <div className="container">
        <div className="services-header">
          <div className="services-avatar-row reveal reveal-scale">
            <img src={avatar1} alt="" className="svc-av" />
            <img src={avatar3} alt="" className="svc-av" />
            <img src={avatar4} alt="" className="svc-av" />
            <img src={avatar5} alt="" className="svc-av" />
          </div>
          <h2 className="reveal reveal-up delay-150">
            What we can
            <br />
            <span className="green-accent">offer</span> you!
          </h2>
        </div>

        <div className="services-list">
          {serviceData.map((svc, idx) => {
            const delays = ['delay-100', 'delay-300', 'delay-500'];
            const delayClass = delays[idx] || '';
            return (
              <div className={`service-row reveal reveal-up ${delayClass}`} key={svc.id}>
                <div className="service-row-left">
                  <span className="service-number">0{idx + 1}</span>
                  <div>
                    <h3>{svc.title}</h3>
                    <p>{svc.desc}</p>
                  </div>
                </div>
                <div className="service-row-right">
                  <span className="service-dash-line"></span>
                  <span className="service-arrow">→</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Services;
