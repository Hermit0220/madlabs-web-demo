import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { BadgeDollarSign, Percent, Settings2, TrendingUp } from 'lucide-react';
import { GradientText, NeonBorder } from '../ui';
import './TaxAdvantage.css';

const cards = [
  { icon: BadgeDollarSign, title: 'ZERO USD IMPACT' },
  { icon: Percent, title: '18% BETTER VAT OPTIMIZATION' },
  { icon: Settings2, title: 'CUSTOMER SUPPORT' },
  { icon: TrendingUp, title: 'INFINITE SCALING' },
];

const AnimatedWordText: React.FC<{ text: string; delayOffset?: number; isGradient?: boolean }> = ({
  text,
  delayOffset = 0,
  isGradient = false,
}) => {
  const words = text.split(' ');
  return (
    <>
      {words.map((word, i) => (
        <span
          key={i}
          style={{
            display: 'inline-flex',
            overflow: 'hidden',
            verticalAlign: 'bottom',
            marginRight: '0.25em',
          }}
        >
          <motion.span
            initial={{ opacity: 0, y: '100%' }}
            whileInView={{ opacity: 1, y: '0%' }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{
              duration: 0.8,
              ease: [0.16, 1, 0.3, 1],
              delay: 0.1 + delayOffset + i * 0.05,
            }}
            style={{ display: 'inline-block' }}
          >
            {isGradient ? (
              <GradientText colors={['#711ec1', '#FF9FFC', '#a855f7']}>{word}</GradientText>
            ) : (
              word
            )}
          </motion.span>
        </span>
      ))}
    </>
  );
};

// Desktop/tablet card with hover NeonBorder
const HoverTaxCard: React.FC<{ icon: React.ElementType; title: string; index: number }> = ({
  icon: Icon,
  title,
  index,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="tax-card"
      data-card-index={index}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ position: 'relative' }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: isHovered ? 1 : 0,
          transition: 'opacity 0.3s',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      >
        <NeonBorder rounded={12} />
      </div>
      <Icon
        className="tax-icon"
        size={24}
        strokeWidth={1.5}
        style={{ position: 'relative', zIndex: 1 }}
      />
      <h3 className="tax-card-title" style={{ position: 'relative', zIndex: 1 }}>
        {title}
      </h3>
    </div>
  );
};

// Mobile carousel wrapper with dots
const MobileCarousel: React.FC<{ children: React.ReactNode; count: number }> = ({
  children,
  count,
}) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const updateDot = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const cardWidth = 170 + 14; // card width + gap
    const scrollLeft = el.scrollLeft;
    const idx = Math.round(scrollLeft / cardWidth);
    setActiveIndex(Math.min(Math.max(idx, 0), count - 1));
  }, [count]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener('scroll', updateDot, { passive: true });
    return () => el.removeEventListener('scroll', updateDot);
  }, [updateDot]);

  const scrollTo = (idx: number) => {
    const el = trackRef.current;
    if (!el) return;
    const cardWidth = 170 + 14;
    el.scrollTo({ left: idx * cardWidth, behavior: 'smooth' });
  };

  return (
    <>
      <div className="tax-grid" ref={trackRef}>
        {children}
      </div>
      <div className="tax-carousel-dots">
        {Array.from({ length: count }).map((_, i) => (
          <button
            key={i}
            className={`tax-carousel-dot${i === activeIndex ? ' active' : ''}`}
            onClick={() => scrollTo(i)}
            aria-label={`Go to card ${i + 1}`}
          />
        ))}
      </div>
    </>
  );
};

const TaxAdvantage: React.FC = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 480px)');
    setIsMobile(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const cardEls = cards.map((card, i) => (
    <HoverTaxCard key={i} icon={card.icon} title={card.title} index={i} />
  ));

  return (
    <section className="tax-advantage-section">
      <div className="tax-header">
        {isMobile ? (
          <h2 className="tax-title">
            <AnimatedWordText text="Drop 18% foreign tax." delayOffset={0} />
            <AnimatedWordText text="Build better, locally." delayOffset={0.2} isGradient={true} />
          </h2>
        ) : (
          <h2 className="tax-title">
            <AnimatedWordText text="Foreign software is" delayOffset={0} />
            <AnimatedWordText text="18% more expensive." delayOffset={0.15} isGradient={true} />
            <br />
            <AnimatedWordText text="We build better here." delayOffset={0.3} />
          </h2>
        )}
        <p className="tax-subtitle">
          With Sri Lanka's recent tax changes, importing software solutions costs 18% more...
        </p>
      </div>

      {isMobile ? (
        <MobileCarousel count={cards.length}>{cardEls}</MobileCarousel>
      ) : (
        <div className="tax-grid">{cardEls}</div>
      )}
    </section>
  );
};

export default TaxAdvantage;
