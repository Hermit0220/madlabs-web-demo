import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedHeading from './AnimatedHeading';
import './DiscoveryExplorer.css';

export interface DiscoveryQuestion {
  id: number | string;
  q: string;
  a: string[];
}

export interface DiscoveryExplorerProps {
  tabs: string[];
  content: Record<string, DiscoveryQuestion[]>;
  initialTab?: string;
  label?: string;
}

export default function DiscoveryExplorer({
  tabs,
  content,
  initialTab,
  label = 'DISCOVERY EXPLORER',
}: DiscoveryExplorerProps) {
  const [activeTab, setActiveTab] = useState(initialTab || tabs[0]);
  const [expandedCard, setExpandedCard] = useState<number | string | null>(null);

  const questions = content[activeTab] || [];

  return (
    <section className="discovery-explorer" id="features">
      <div className="discovery-explorer-inner">
        <div className="discovery-left-rail">
          <h3 className="discovery-label">{label}</h3>

          <div className="discovery-tabs-container">
            <div className="discovery-tabs">
              {tabs.map((tab) => {
                const isActive = activeTab === tab;
                return (
                  <button
                    key={tab}
                    className={`discovery-tab-pill ${isActive ? 'active' : ''}`}
                    onClick={() => {
                      setActiveTab(tab);
                      setExpandedCard(null);
                    }}
                  >
                    <div className="discovery-tab-icon">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M12 2L22 20H2L12 2Z" />
                      </svg>
                    </div>
                    {tab}
                  </button>
                );
              })}
            </div>
            <div className="discovery-tabs-scroll-indicator desktop-hidden">
              <ChevronRight size={18} />
            </div>
          </div>
        </div>

        <div className="discovery-right-panel">
          <AnimatedHeading key={activeTab} as="h2" className="discovery-panel-title">
            {activeTab}
          </AnimatedHeading>

        <div className="discovery-question-cards">
          {questions.map((item) => {
            const isExpanded = expandedCard === item.id;
            return (
              <div key={item.id} className="discovery-question-container">
                <div
                  className={`discovery-question-card ${isExpanded ? 'expanded' : ''}`}
                  onClick={() => setExpandedCard(isExpanded ? null : item.id)}
                  style={{ borderRadius: isExpanded ? '13px 13px 0 0' : '13px' }}
                >
                  <p className="discovery-q-text">{item.q}</p>
                  <div
                    className="discovery-q-icon"
                    style={{
                      transform: isExpanded ? 'rotate(90deg)' : 'none',
                      transition: 'transform 0.3s',
                    }}
                  >
                    <ChevronRight size={16} />
                  </div>
                </div>
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="discovery-expanded-content-wrapper"
                      style={{ overflow: 'hidden' }}
                    >
                      <div className="discovery-expanded-content">
                        {item.a.map((paragraph, pIdx) => (
                          <p key={pIdx} className="discovery-a-text">
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
          </div>
        </div>
      </div>
    </section>
  );
}
