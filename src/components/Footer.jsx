import './Footer.css';
import { footerLinks } from '../data';

function Footer() {
  return (
    <footer className="footer" id="contact" role="contentinfo">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <h3 className="footer-logo">
              <span className="footer-logo-dot" aria-hidden="true" /> StatusQuo
            </h3>
            <p>
              Building digital experiences that matter. We combine creativity and
              technology to deliver solutions that stand out.
            </p>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div className="footer-col" key={category}>
              <h4>{category}</h4>
              <ul>
                {links.map((link) => (
                  <li key={link}>
                    <a href="#">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="footer-col">
            <h4>Write to Practice</h4>
            <ul>
              <li><a href="#">34 Patel Nagar 2.0</a></li>
              <li><a href="#">Bhopal, MP 462045</a></li>
              <li><a href="mailto:info@statusquo.com">info@statusquo.com</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} StatusQuo. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
