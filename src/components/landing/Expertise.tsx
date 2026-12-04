import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Code, Cpu, Cloud, PenTool, Handshake } from 'lucide-react';
import { NeonBorder, AnimatedHeading } from '../ui';
import './Expertise.css';

const topCards = [
  {
    id: 0,
    icon: Code,
    title: 'Web & Product Engineering',
    subtitle: 'Custom, scalable applications built with modern stacks.',
  },
  { id: 1, icon: Cpu, title: 'AI-Enabled Workflows', subtitle: 'Intelligent automation.' },
];

const bottomCards = [
  { id: 2, icon: Cloud, title: 'Cloud & Infrastructure', subtitle: 'Secure, resilient hosting.' },
  { id: 3, icon: PenTool, title: 'Product Design & UX', subtitle: 'Interfaces that work.' },
  { id: 4, icon: Handshake, title: 'Engagement', subtitle: 'Long-term partnerships.' },
];

const allCards = [...topCards, ...bottomCards];

const getFlexValue = (id: number, hoveredCard: number | null) => {
  if (hoveredCard === null) return id === 0 ? 2 : 1;
  return hoveredCard === id ? 2 : 1;
};

/** Desktop/tablet bento row — defined OUTSIDE parent to prevent remount on state change */
const DesktopRow: React.FC<{
  cards: typeof topCards;
  hoveredCard: number | null;
  setHoveredCard: (id: number | null) => void;
}> = ({ cards, hoveredCard, setHoveredCard }) => (
  <div className="bento-row">
    {cards.map((card) => {
      const Icon = card.icon;
      return (
        <motion.div
          key={card.id}
          className="bento-card"
          data-card-index={card.id}
          layout
          initial={false}
          animate={{ flex: getFlexValue(card.id, hoveredCard) }}
          transition={{ type: 'spring', stiffness: 260, damping: 28 }}
          onMouseEnter={() => setHoveredCard(card.id)}
          onMouseLeave={() => setHoveredCard(null)}
        >
          <div
            style={{
              position: 'absolute',
              inset: 0,
              opacity: hoveredCard === card.id ? 1 : 0,
              transition: 'opacity 0.3s',
              pointerEvents: 'none',
              zIndex: 0,
            }}
          >
            <NeonBorder rounded={16} />
          </div>
          <div className="bento-card-content" style={{ position: 'relative', zIndex: 1 }}>
            <Icon className="bento-icon" size={32} />
            <h3 className="bento-card-title">{card.title}</h3>
            <p className="bento-card-subtitle">{card.subtitle}</p>
          </div>
        </motion.div>
      );
    })}
  </div>
);

/** Mobile: a single scroll-snap row with dot indicators */
const MobileRow: React.FC<{
  cards: typeof topCards;
  hoveredCard: number | null;
  setHoveredCard: (id: number | null) => void;
}> = ({ cards, hoveredCard, setHoveredCard }) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const updateDot = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const cardWidth = 170 + 14; // card width + gap
    const idx = Math.round(el.scrollLeft / cardWidth);
    setActiveIndex(Math.min(Math.max(idx, 0), cards.length - 1));
  }, [cards.length]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener('scroll', updateDot, { passive: true });
    return () => el.removeEventListener('scroll', updateDot);
  }, [updateDot]);

  const scrollTo = (idx: number) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({ left: idx * (170 + 14), behavior: 'smooth' });
  };

  return (
    <>
      <div className="bento-row" ref={trackRef}>
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.id}
              className="bento-card"
              data-card-index={card.id}
              onMouseEnter={() => setHoveredCard(card.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  opacity: hoveredCard === card.id ? 1 : 0,
                  transition: 'opacity 0.3s',
                  pointerEvents: 'none',
                  zIndex: 2,
                }}
              >
                <NeonBorder rounded={20} />
              </div>
              <div className="bento-card-content">
                <Icon className="bento-icon" size={28} />
                <h3 className="bento-card-title">{card.title}</h3>
                <p className="bento-card-subtitle">{card.subtitle}</p>
              </div>
            </div>
          );
        })}
      </div>
      <div className="bento-carousel-dots">
        {cards.map((_, i) => (
          <button
            key={i}
            className={`bento-carousel-dot${i === activeIndex ? ' active' : ''}`}
            onClick={() => scrollTo(i)}
            aria-label={`Go to card ${i + 1}`}
          />
        ))}
      </div>
    </>
  );
};

const Expertise: React.FC = () => {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 480px)');
    setIsMobile(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return (
    <section className="expertise-section" id="services">
      <AnimatedHeading as="h2" className="expertise-title">
        Our Expertise
      </AnimatedHeading>

      {isMobile ? (
        <div className="bento-grid">
          <MobileRow cards={allCards} hoveredCard={hoveredCard} setHoveredCard={setHoveredCard} />
        </div>
      ) : (
        <div className="bento-grid">
          <DesktopRow cards={topCards} hoveredCard={hoveredCard} setHoveredCard={setHoveredCard} />
          <DesktopRow
            cards={bottomCards}
            hoveredCard={hoveredCard}
            setHoveredCard={setHoveredCard}
          />
        </div>
      )}
      <button
        className="tax-action-btn"
        onClick={() => {
          document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
        }}
      >
        See what we build
      </button>
    </section>
  );
};

export default Expertise;
