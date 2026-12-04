import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { WHATSAPP_URL } from '../../constants/contact';
import logo from '../../assets/logos/madlabs-logo.png';
import footerBg from '../../assets/images/footer-bg.png';
import { ColorBends, StarfieldButton } from '../ui';
import './Footer.css';

const Footer: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleExploreProducts = () => {
    if (location.pathname === '/') {
      document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/#work');
    }
  };

  return (
    <div className="footer-wrapper" id="contact">
      <div className="cta-card-container">
        <div className="cta-card">
          <div className="cta-bg">
            <ColorBends
              colors={['#ff5c7a', '#8a5cff', '#00ffd1']}
              rotation={90}
              speed={0.2}
              scale={1}
              frequency={1}
              warpStrength={1}
              mouseInfluence={1}
              noise={0.15}
              parallax={0.5}
              iterations={1}
              intensity={1.5}
              bandWidth={6}
              transparent={true}
              autoRotate={0}
            />
          </div>
          <div className="cta-overlay"></div>
          <div className="cta-content">
            <h2 className="cta-title">Let's solve it.</h2>
            <div className="cta-buttons">
              <StarfieldButton
                label="Start a conversation"
                padding="14px 32px"
                rounded={100}
                font={{ fontSize: 14, fontFamily: 'Inter', fontWeight: 600 }}
                link={WHATSAPP_URL}
                newTab={true}
              />
              <button
                className="btn-ghost"
                onClick={handleExploreProducts}
              >
                Explore our products
              </button>
            </div>
          </div>
        </div>
      </div>

      <footer className="footer">
        <img src={footerBg} alt="" className="footer-bg-img" />
        <div className="footer-inner">
          <div className="brand-col">
            <img src={logo} alt="MAD LABS" className="footer-logo" />
            <p className="brand-tagline">Building systems that adapt to your process.</p>
          </div>
          <div className="nav-col">
            <h4 className="footer-heading">NAVIGATION</h4>
            <ul className="footer-links">
              <li>
                <a href="#work">Work</a>
              </li>
              <li>
                <a href="#services">Services</a>
              </li>
              <li>
                <a href="#about">About</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </div>
          <div className="contact-col">
            <h4 className="footer-heading">CONTACT</h4>
            <p className="contact-text">hello@madlabs.lk</p>
            <p className="contact-text">Colombo, Sri Lanka</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 MAD LABS. All rights reserved.</p>
          <div className="legal-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
