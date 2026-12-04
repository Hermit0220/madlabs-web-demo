import React from 'react';
import './PainPoint.css';

const PainPoint: React.FC = () => {
  return (
    <section className="pain-point-section" id="about">
      <div className="pain-point-content">
        <h2 className="pain-point-heading">
          Tired of paying millions for someone else's template?
        </h2>
        <div className="pain-point-paragraphs">
          <p>
            Most software agencies in Sri Lanka do the same thing: they take an off-the-shelf
            system, slap your logo on it, and charge you bespoke prices. You end up with a bloated,
            clunky system that doesn't actually fit how your business works.
          </p>
          <p>
            We exist because we believe Sri Lankan businesses deserve better. We engineer custom
            software from the ground up platforms that are fast, secure, and designed specifically
            for your operational realities.
          </p>
        </div>
      </div>
    </section>
  );
};

export default PainPoint;
