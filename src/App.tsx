import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar, SideNav, Footer, ScrollToHash } from './components/layout';
import Home from './pages/Home';
import ServicesPage from './pages/Services';
import ComingSoon from './pages/ComingSoon';
import { SHOW_FULL_SITE } from './constants/launch';

const HRPlatform = React.lazy(() => import('./pages/HRPlatform'));
const KPITracker = React.lazy(() => import('./pages/KPITracker'));
const AIPersona = React.lazy(() => import('./pages/AIPersona'));
const ComTracker = React.lazy(() => import('./pages/ComTracker'));

const FullSite: React.FC = () => {
  const [showSideNav, setShowSideNav] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowSideNav(window.scrollY > 150);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <Router basename={import.meta.env.BASE_URL}>
      <ScrollToHash />
      <div className="app-container">
        <Navbar isVisible={!showSideNav} />
        <SideNav isVisible={showSideNav} />
        <main>
          <React.Suspense
            fallback={
              <div role="status" aria-live="polite" style={{ padding: '8rem 2rem', color: '#fff' }}>
                Loading…
              </div>
            }
          >
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/hr" element={<HRPlatform />} />
              <Route path="/kpi" element={<KPITracker />} />
              <Route path="/ai-persona" element={<AIPersona />} />
              <Route path="/com-tracker" element={<ComTracker />} />
              <Route
                path="/about"
                element={
                  <div style={{ paddingTop: '8rem', padding: '8rem 2rem', color: '#fff' }}>
                    About Page (Coming Soon)
                  </div>
                }
              />
              <Route
                path="/contact"
                element={
                  <div style={{ paddingTop: '8rem', padding: '8rem 2rem', color: '#fff' }}>
                    Contact Page (Coming Soon)
                  </div>
                }
              />
            </Routes>
          </React.Suspense>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

const App: React.FC = () => {
  return SHOW_FULL_SITE ? <FullSite /> : <ComingSoon />;
};

export default App;
