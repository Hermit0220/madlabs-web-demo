import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { Menu } from 'lucide-react';
import './Navbar.css';
import logo from '../../assets/logos/madlabs-logo.png';

interface NavbarProps {
  isVisible: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ isVisible }) => {
  const location = useLocation();

  return (
    <div className="navbar-wrapper">
      <AnimatePresence>
        {isVisible && (
          <motion.nav
            className="navbar-container glass-panel"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{
              type: 'spring',
              stiffness: 300,
              damping: 20,
              mass: 0.8,
            }}
          >
            <div className="navbar-logo">
              <Link to="/">
                <img src={logo} alt="MADLABS Logo" />
              </Link>
            </div>

            <div className="navbar-links">
              {location.pathname === '/hr' ? (
                <>
                  <a href="#features">Features</a>
                  <a href="#capabilities">Capabilities</a>
                  <a href="#workflow">Workflow</a>
                  <a href="#contact">Contact</a>
                </>
              ) : (
                <>
                  <a href="#work">Work</a>
                  <a href="#services">Services</a>
                  <a href="#about">About</a>
                  <a href="#contact">Contact</a>
                </>
              )}
            </div>

            <button className="navbar-menu-btn" aria-label="Toggle menu">
              <span>MENU</span>
              <Menu size={16} />
            </button>
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Navbar;
