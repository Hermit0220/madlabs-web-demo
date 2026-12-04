import React from 'react';
import { motion } from 'framer-motion';
import './HeroSection.css';
import landingHeroVideo from '../../assets/videos/landing-hero-video.mp4';
import { StarfieldButton } from '../ui';
import TextType from './TextType';

import logo from '../../assets/logos/madlabs-logo.png';

const HeroSection: React.FC = () => {
  return (
    <section className="hero-section">
      <video src={landingHeroVideo} className="hero-bg" autoPlay loop muted playsInline />
      <div className="hero-overlay" />

      <div className="hero-content">
        <motion.div
          className="hero-brand-top"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <img src={logo} alt="MAD Labs Logo" className="hero-brand-logo" />
          <span className="hero-brand-text">
            <strong>MAD</strong> Laboratories
          </span>
        </motion.div>
        <motion.h1
          className="hero-title hero-title-desktop"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          We are here
          <br />
          to solve...
        </motion.h1>
        <motion.h1
          className="hero-title hero-title-mobile"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <TextType
            text="We are here to solve..."
            typingSpeed={75}
            pauseDuration={1500}
            showCursor={true}
            cursorCharacter="|"
          />
        </motion.h1>
        <motion.p
          className="hero-description"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          We build intelligent digital experiences, software platforms and technology solutions
          designed to help ambitious businesses grow.
        </motion.p>
        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <StarfieldButton
            label="Explore our work"
            link="#work"
            padding="16px 36px"
            rounded={100}
            font={{ fontSize: 15, fontFamily: 'Inter', fontWeight: 600 }}
          />
          <a href="#contact" className="hero-btn-secondary">
            Let's talk
          </a>
        </motion.div>
      </div>

      {/* Floating Labels Desktop Only */}
      <div className="floating-labels-container">
        <div className="floating-label software-label">
          <div className="label-content">SOFTWARE ENGINEERING</div>
          <svg width="60" height="20" viewBox="0 0 60 20" className="label-line">
            <path d="M0,10 L50,10" stroke="rgba(255,255,255,0.3)" strokeWidth="1" fill="none" />
            <circle cx="55" cy="10" r="3" fill="rgba(255,255,255,0.5)" />
          </svg>
        </div>
        <div className="floating-label ai-label">
          <div className="label-content">AI SOLUTIONS</div>
          <svg width="80" height="40" viewBox="0 0 80 40" className="label-line">
            <path d="M0,20 L70,20" stroke="rgba(255,255,255,0.3)" strokeWidth="1" fill="none" />
            <circle cx="75" cy="20" r="3" fill="rgba(255,255,255,0.5)" />
          </svg>
        </div>
        <div className="floating-label digital-label">
          <div className="label-content">DIGITAL PRODUCTS</div>
          <svg width="50" height="20" viewBox="0 0 50 20" className="label-line">
            <path d="M0,10 L40,10" stroke="rgba(255,255,255,0.3)" strokeWidth="1" fill="none" />
            <circle cx="45" cy="10" r="3" fill="rgba(255,255,255,0.5)" />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
