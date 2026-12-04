import React from 'react';
import SEO from '../components/SEO';

const ServicesPage: React.FC = () => {
  return (
    <div className="pt-32 pb-24 px-8 max-w-7xl mx-auto">
      <SEO title="Services" description="Explore our specialized engineering tracks: SAAS, Web, AI, and Utilities." />
      <h1 className="text-5xl font-headline font-black mb-8">Specialized Tracks</h1>
      <p className="text-xl text-on-surface-variant max-w-2xl">
        We provide deep technical expertise across four core domains, ensuring each solution is architected for scale and resilience.
      </p>
      {/* Detailed content would go here */}
    </div>
  );
};

export default ServicesPage;
