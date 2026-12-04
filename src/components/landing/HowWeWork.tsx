import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import './HowWeWork.css';
import { StarfieldButton, AnimatedHeading } from '../ui';
import { WHATSAPP_URL } from '../../constants/contact';

export interface Step {
  id: number;
  title: string;
  description: string;
  align: 'left' | 'right';
}

const defaultSteps: Step[] = [
  {
    id: 1,
    title: 'Understand',
    description: 'We dig deep into your operations to find the real problem.',
    align: 'right',
  },
  {
    id: 2,
    title: 'Architect',
    description: 'Designing a robust, scalable system that fits your specific needs.',
    align: 'left',
  },
  {
    id: 3,
    title: 'Build',
    description: 'Precision engineering with modern, secure technologies.',
    align: 'right',
  },
  {
    id: 4,
    title: 'Deploy',
    description: 'Seamless integration into your existing workflows.',
    align: 'left',
  },
  {
    id: 5,
    title: 'Support',
    description: 'Ongoing maintenance and iteration as your business grows.',
    align: 'right',
  },
];

interface HowWeWorkProps {
  title?: string;
  steps?: Step[];
  buttonLabel?: string;
}

const HowWeWork: React.FC<HowWeWorkProps> = ({
  title = 'How We Work',
  steps = defaultSteps,
  buttonLabel = 'Start your journey',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [glowActive, setGlowActive] = useState(false);

  // On phones (≤480px): animate once so content stays visible after scrolling past trigger zone
  const isMobile = typeof window !== 'undefined' && window.innerWidth <= 480;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    // Lowered threshold to 0.99 so the glow reliably triggers as the line touches the button
    if (latest >= 0.99 && !glowActive) {
      setGlowActive(true);
    } else if (latest < 0.99 && glowActive) {
      setGlowActive(false);
    }
  });

  return (
    <section className="how-we-work-section" id="services">
      <AnimatedHeading as="h2" className="how-we-work-title">
        {title}
      </AnimatedHeading>

      <div className="timeline-container" ref={containerRef}>
        {/* Lines span the full container — all the way down to the button */}
        <div className="timeline-bg-line" />
        <motion.div className="timeline-fill-line" style={{ height: lineHeight }} />

        {/* Steps */}
        <div className="timeline-steps-wrapper">
          {steps.map((step) => (
            <div key={step.id} className={`timeline-item align-${step.align}`}>
              {/* Dot on the timeline */}
              <div className="timeline-node-wrapper">
                <motion.div
                  className="timeline-node"
                  initial={{ backgroundColor: '#333', borderColor: '#555' }}
                  whileInView={{ backgroundColor: '#a855f7', borderColor: '#a855f7' }}
                  viewport={{
                    once: false,
                    margin: isMobile ? '-30% 0px -15% 0px' : '-40% 0px -40% 0px',
                  }}
                />
              </div>

              {/* Text content */}
              <motion.div
                className="timeline-content"
                initial={{ opacity: 0, x: step.align === 'left' ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{
                  once: false,
                  margin: isMobile
                    ? '-30% 0px -15% 0px' // mobile: appear when 30% from top, hide when 15% past bottom
                    : '-40% 0px -40% 0px', // desktop: keep original tight centering
                }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              >
                <h3 className="step-title">{step.title}</h3>
                <p className="step-description">{step.description}</p>
              </motion.div>
            </div>
          ))}
        </div>

        {/* Button — line reaches it, then glows via forceActive */}
        {buttonLabel && (
          <div className="section-7-action">
            <StarfieldButton
              label={buttonLabel}
              padding="18px 53px"
              rounded={100}
              font={{ fontSize: 18, fontFamily: 'Inter', fontWeight: 600 }}
              forceActive={glowActive}
              link={WHATSAPP_URL}
              newTab={true}
            />
          </div>
        )}
      </div>
    </section>
  );
};

export default HowWeWork;
