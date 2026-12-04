import React from 'react';
import './SliderSection.css';

interface StatData {
  title: string;
  subtitle: string;
  glowColor: string;
  textColor: string;
}

const stats: StatData[] = [
  { title: '100%', subtitle: 'client retention', glowColor: 'rgba(255,60,120,0.15)', textColor: '#ff3c78' },
  { title: '99.99%', subtitle: 'uptime', glowColor: 'rgba(255,255,255,0.1)', textColor: '#888' },
  { title: '250+', subtitle: 'projects shipped', glowColor: 'rgba(162,82,255,0.15)', textColor: '#a252ff' },
  { title: '24/7', subtitle: 'expert support', glowColor: 'rgba(60,200,255,0.15)', textColor: '#3cc8ff' }
];

const duplicatedStats = [...stats, ...stats];

const SliderSection: React.FC = () => {
  return (
    <section className="slider-section">
      <div className="slider-container">
        <div className="slider-track">
          {duplicatedStats.map((stat, index) => (
            <div className="stat-card" key={index}>
              <div 
                className="stat-glow" 
                style={{ backgroundColor: stat.glowColor }} 
              />
              <div className="stat-content">
                <h3 className="stat-title">{stat.title}</h3>
                <p className="stat-subtitle" style={{ color: stat.textColor }}>
                  {stat.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SliderSection;
