import React from 'react';
import './TaxBanner.css';

const TaxBanner: React.FC = () => {
  return (
    <section className="tax-banner-section">
      <div className="tax-banner-inner">
        <h3 className="tax-title">Important Tax Update</h3>
        <p className="tax-body">
          Effective July 2026, importing foreign software solutions will incur an 18% VAT premium.<br />
          Partner with MAD LABS to future-proof your digital infrastructure with superior local
          engineering, completely avoiding this upcoming tax burden.
        </p>
      </div>
    </section>
  );
};

export default TaxBanner;
