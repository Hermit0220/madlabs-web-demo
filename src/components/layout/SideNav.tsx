import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { Mail, GitBranch, Zap, Layout, Info, Briefcase, Folder } from 'lucide-react';
import './SideNav.css';
import logo from '../../assets/logos/madlabs-logo.png';

interface SideNavProps {
  isVisible: boolean;
}

interface NavItemProps {
  icon: React.ElementType;
  label: string;
  href: string;
}

const NavItem: React.FC<NavItemProps> = ({ icon: Icon, label, href }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <a
      href={href}
      className="nav-item"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="nav-icon">
        <Icon size={20} />
      </div>
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ width: 0, opacity: 0, marginLeft: 0 }}
            animate={{ width: 'auto', opacity: 1, marginLeft: 10 }}
            exit={{ width: 0, opacity: 0, marginLeft: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="nav-label"
          >
            {label}
          </motion.div>
        )}
      </AnimatePresence>
    </a>
  );
};

const SideNav: React.FC<SideNavProps> = ({ isVisible }) => {
  const location = useLocation();

  const hrLinks = [
    { label: 'Features', href: '#features', icon: Layout },
    { label: 'Capabilities', href: '#capabilities', icon: Zap },
    { label: 'Workflow', href: '#workflow', icon: GitBranch },
    { label: 'Contact', href: '#contact', icon: Mail },
  ];

  const defaultLinks = [
    { label: 'Work', href: '#work', icon: Folder },
    { label: 'Services', href: '#services', icon: Briefcase },
    { label: 'About', href: '#about', icon: Info },
    { label: 'Contact', href: '#contact', icon: Mail },
  ];

  const links = location.pathname === '/hr' ? hrLinks : defaultLinks;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="sidenav-container glass-panel"
          initial={{ scale: 0.8, opacity: 0, y: 50, x: '-50%' }}
          animate={{ scale: 1, opacity: 1, y: 0, x: '-50%' }}
          exit={{ scale: 0.8, opacity: 0, pointerEvents: 'none', y: 50, x: '-50%' }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        >
          <div className="sidenav-content">
            <div className="sidenav-links">
              {links.map((link) => (
                <NavItem key={link.label} {...link} />
              ))}
            </div>
            <div className="sidenav-logo">
              <Link to="/">
                <img src={logo} alt="MADLABS Logo" />
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SideNav;
