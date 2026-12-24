
import './Footer.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faGithub,
  faLinkedin,
} from '@fortawesome/free-brands-svg-icons';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main container">

        <div className="footer-details">

          <div className="footer-brand">
            <p>
              A LITTLE BIT OF CREATIVITY,
              <br />
              A LOT OF PASSION,
              <br />
              AND
              <br />
              A LOT OF CURIOSITY.
            </p>
          </div>

          <div className="footer-links">
            <p className="footer-label">EXPLORE</p>
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-connect">
            <p className="footer-label">FIND ME ON</p>

            <a
              href="https://github.com/jiyaaggarwal0607"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FontAwesomeIcon icon={faGithub} />
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/jiya-aggarwal-83450037a/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FontAwesomeIcon icon={faLinkedin} />
              LinkedIn
            </a>
          </div>

        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Jiya Aggarwal. All rights reserved.</p>
        <a href="#home">BACK TO TOP ↑</a>
        <p>DESIGNED & BUILT WITH CARE <span>♥</span></p>
      </div>
    </footer>
  );
}

export default Footer;
