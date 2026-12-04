import React, { useState, useEffect, useRef } from 'react';
import CountUp from '../ui/CountUp';
import GradientText from '../ui/GradientText';
import './Stats.css';

interface Stat {
  to: number;
  suffix: string;
  label: string;
  duration: number;
}

const stats: Stat[] = [
  { to: 100, suffix: '%', label: 'CLIENT RETENTION', duration: 2 },
  { to: 6, suffix: '', label: 'CORE PRODUCTS', duration: 1.5 },
  { to: 3, suffix: '', label: 'CONTINENTS', duration: 1.5 },
  { to: 99, suffix: '%', label: 'CLIENT SATISFACTION', duration: 2 },
];

// A single stat item for the ticker — static final value after count-up
const TickerStatItem: React.FC<{ stat: Stat; startCount: boolean }> = ({ stat, startCount }) => (
  <div className="stats-ticker-item">
    <div className="stats-ticker-number">
      <GradientText colors={['#a855f7', '#c084fc']}>
        <CountUp to={stat.to} duration={stat.duration} startWhen={startCount} />
        {stat.suffix}
      </GradientText>
    </div>
    <span className="stats-ticker-label">{stat.label}</span>
  </div>
);

const Stats: React.FC = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [startCount, setStartCount] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)');
    setIsMobile(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // Trigger count-up when section enters viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setStartCount(true);
      },
      { threshold: 0.2 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="stats-section" ref={sectionRef}>
      <h2 className="stats-title">
        SMALL
        <span>
          TEAM,{' '}
          <GradientText colors={['#711ec1', '#FF9FFC', '#a855f7']}>
            {' '}
            SERIOUS OUTPUT
          </GradientText>{' '}
        </span>
      </h2>

      {isMobile ? (
        /* ── Mobile: infinite scrolling ticker ── */
        <div className="stats-ticker-wrapper">
          {/* fade edges */}
          <div className="stats-ticker-fade stats-ticker-fade--left" />
          <div className="stats-ticker-fade stats-ticker-fade--right" />

          <div className="stats-ticker-track">
            {/* Duplicate the stats 3× for a seamless infinite loop */}
            {[...stats, ...stats, ...stats].map((stat, i) => (
              <TickerStatItem key={i} stat={stat} startCount={startCount} />
            ))}
          </div>
        </div>
      ) : (
        /* ── Desktop: original 4-column grid ── */
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-item">
              <div className="stat-number-wrapper">
                <GradientText colors={['#a855f7', '#c084fc']}>
                  <CountUp to={stat.to} duration={stat.duration} startWhen={startCount} />
                  {stat.suffix}
                </GradientText>
              </div>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      )}

      <div className="testimonial-card">
        <blockquote className="testimonial-quote">
          "MAD LABS didn't just build us a platform; they re-engineered how we process data. What
          used to take days now takes seconds. Their understanding of enterprise architecture is
          unmatched in the local market."
        </blockquote>
        <p className="testimonial-author">— CTO, LEADING FINANCIAL INSTITUTION</p>
      </div>
    </section>
  );
};

export default Stats;
