import React from 'react';
import { Helmet } from 'react-helmet-async';
import logo from '../assets/logos/madlabs-logo.png';
import { WHATSAPP_URL } from '../constants/contact';
import './ComingSoon.css';

const ComingSoon: React.FC = () => {
  return (
    <main className="coming-soon">
      <Helmet>
        <title>MADLABS | Coming soon</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <div className="coming-soon__content">
        <div className="coming-soon__logo-container">
          <img
            src={logo}
            alt="MADLABS Logo"
            className="coming-soon__logo"
            width={160}
            height={40}
          />
        </div>
        <h1 className="coming-soon__headline">Something new is coming.</h1>
        <p className="coming-soon__description">
          We&apos;re preparing a new digital experience. In the meantime, we&apos;d love to hear
          from you.
        </p>
        <div className="coming-soon__actions">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="coming-soon__btn coming-soon__btn--primary"
          >
            Chat on WhatsApp
          </a>
          <a
            href="mailto:hello@madlabs.lk"
            className="coming-soon__btn coming-soon__btn--secondary"
          >
            Email us
          </a>
        </div>
      </div>
    </main>
  );
};

export default ComingSoon;
