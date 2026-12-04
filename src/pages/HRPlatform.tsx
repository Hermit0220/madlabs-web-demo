import SEO from '../components/SEO';
import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Shield,
  Zap,
  TrendingUp,
  Users,
  Search,
  Target,
  Database,
} from 'lucide-react';
import hrHeroVideo from '../assets/videos/hr-hero-video.mp4';
import HowWeWork from '../components/landing/HowWeWork';
import { WHATSAPP_URL } from '../constants/contact';
import {
  NeonBorder,
  StarfieldButton,
  AnimatedHeading,
  MobileScrollVideo,
  DiscoveryExplorer,
} from '../components/ui';
import './HRPlatform.css';

const HRPlatform: React.FC = () => {
  // Responsive state
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Hero Animation
  const { scrollY } = useScroll();

  const desktopScale = useTransform(scrollY, [0, 500], [1, 1.8]);

  const desktopRadius = useTransform(scrollY, [0, 500], ['20px', '0px']);

  const tabs = [
    'The problem',
    'The data & security',
    'The hierarchy',
    'Speed & reliability',
    'The competition',
    'Growth',
  ];

  const discoveryContent: Record<string, { id: number; q: string; a: string[] }[]> = {
    'The problem': [
      {
        id: 1,
        q: 'Fragmented HR processes',
        a: [
          'MAD HR consolidates fragmented HR processes into one secure, compliant platform.',
          'It replaces separate tools, spreadsheets, and manual processes.',
          'The old setup included separate fragmented systems for time clocks, payroll, and performance tracking.',
          'HR work is no longer split across disconnected systems.',
        ],
      },
      {
        id: 2,
        q: 'Manual payroll pain',
        a: [
          'The old setup caused payroll errors, leave disputes, compliance gaps, and wasted man-hours.',
          'HR teams had to compile everything and double-check manually.',
          'Many companies use manual or roundabout methods for CEFTS-friendly paystub generation.',
          'The old process made the purpose of existing systems questionable because people still had to work around them manually.',
        ],
      },
      {
        id: 3,
        q: 'Real-time payroll instead of waiting',
        a: [
          'Payroll processes in real time, effectively instantly.',
          'When a user clicks Run Payroll, the system synchronously iterates through active employees and calculates payslips on the spot.',
          'There are no batch queues or overnight waits. For a standard SME, the processing time takes mere seconds.',
          'Payroll should be run in real time with no more waiting queues.',
          'MAD HR turns a multi-day payroll chore into a one-click instant process.',
        ],
      },
    ],
    'The data & security': [
      {
        id: 4,
        q: 'Zero-trust data isolation',
        a: [
          'Zero-trust data isolation means the system assumes no one should be trusted to see anything until it mathematically proves they have the exact right to view that data.',
          'For HR managers, this protects sensitive payroll and performance data from internal or external leaks.',
          'Access is not based on just being logged in.',
        ],
      },
      {
        id: 5,
        q: 'Access risks prevented',
        a: [
          'An employee should not be able to alter a payslip URL and view another employee’s salary.',
          'The system checks identity and role every time the link is clicked.',
          'A junior admin can approve leave, but cannot access executive payroll or master audit logs.',
          'The system isolates features by strict roles and blocks tampering with history.',
        ],
      },
      {
        id: 6,
        q: 'Cross-company isolation and compliance',
        a: [
          'Company A must never be able to see Company B’s data.',
          'The architecture stamps each record with a Company ID and database queries must be filtered by that company ID.',
          'The system has an immutable enterprise-grade audit log.',
          'It supports GDPR-level compliance, native data export, and account anonymization.',
          'The platform protects privacy and data integrity by design.',
        ],
      },
    ],
    'The hierarchy': [
      {
        id: 7,
        q: 'Semantic RBAC',
        a: [
          'MAD HR uses a Semantic Permission Registry rather than basic Admin vs User roles.',
          'Permissions are specific and granular, such as EMPLOYEE_VIEW_SELF versus EMPLOYEE_VIEW_ALL.',
          'The system checks exact actions instead of broad role labels.',
        ],
      },
      {
        id: 8,
        q: 'Self vs all permission matrix',
        a: [
          'An employee can view only their own payslips and leave requests.',
          'The HR Admin can run payroll, approve leave, and see everyone’s payslips, but cannot access audit logs or system jobs.',
          'The Owner has the full set plus exclusive audit log access.',
          'The same screens and API routes behave differently based on permissions.',
        ],
      },
      {
        id: 9,
        q: 'Flexible custom roles',
        a: [
          'A future custom Manager role can be created without rewriting the application.',
          'Role switches can simply be flipped such as LEAVE_REQUEST_APPROVE on and PAYSLIP_VIEW off.',
          'The benefit is fine-grained control without rebuilding the system.',
          'The platform gives a scalpel, not a blunt instrument.',
        ],
      },
    ],
    'Speed & reliability': [
      {
        id: 10,
        q: 'Instant payroll execution',
        a: [
          'Payroll runs in real time.',
          'Clicking Run Payroll triggers direct synchronous processing.',
          'The system calculates payslips immediately.',
          'There are no background batch jobs for the SME use case.',
          'The user sees the result in seconds.',
        ],
      },
      {
        id: 11,
        q: 'Built for heavy concurrent use',
        a: [
          'The system is stress-tested against 200 concurrent virtual users.',
          'This means 200 HR managers making heavy payroll and employee list requests at the same time.',
          'The system is positioned to comfortably support thousands of employees or hundreds of SME companies.',
          'Reliable at payday and month-end.',
        ],
      },
      {
        id: 12,
        q: 'Scale without slowdown',
        a: [
          'The product is priced for SMEs but built like an enterprise engine.',
          'Whether a company has 20 employees or 2,000, the dashboard should not slow down.',
          'End-of-month reliability and performance under load.',
          'Payroll works instantly when many companies try to run it at the same time.',
        ],
      },
    ],
    'The competition': [
      {
        id: 13,
        q: 'Local tools and SLIPS limitations',
        a: [
          'Many local tools such as MiHCM, Humanised, Better HR, CoreHR, and Biz PAY export SLIPS files.',
          'SLIPS is a batch process, so payroll money may not reach employees until later, such as Monday after a Friday upload.',
          'MAD HR focuses on the difference between batch and real-time payout behavior.',
        ],
      },
      {
        id: 14,
        q: 'CEFTS advantage',
        a: [
          'CEFTS is the real-time transfer system.',
          'MAD HR’s advantage is CEFTS-ready payouts or direct API integration for instant payroll.',
          'Payroll run on Friday can result in payment on Friday itself.',
          'Some tools only generate bank files while MAD HR aims for real-time transfer readiness.',
        ],
      },
      {
        id: 15,
        q: 'Foreign tools vs local agility',
        a: [
          'Foreign HR platforms treat Sri Lanka as secondary or tertiary.',
          'When local rules change, users may need support tickets and long waits.',
          'MAD HR is built locally and can update statutory changes quickly.',
          'Zero-workaround angle: no Excel hacks for tax slabs or EPF changes.',
          'MAD HR removes implementation delays and gives a modern, consumer-grade experience.',
        ],
      },
    ],
    Growth: [
      {
        id: 16,
        q: 'Self-registration onboarding',
        a: [
          'Companies can onboard themselves without MAD Labs entering the data.',
          'The flow includes public registration, a multi-step form, magic-link verification, pending approval, and automatic provisioning.',
          'After approval, the company’s isolated environment is created automatically.',
          'The business owner can then log in and start adding employees and running payroll.',
        ],
      },
      {
        id: 17,
        q: 'Zero implementation friction',
        a: [
          'Legacy HR software often needs sales demos, contracts, implementation fees, and manual setup by engineers.',
          'MAD HR removes that friction. A company can register, verify, and be ready the same day.',
          'The environment is pre-loaded with Sri Lankan statutory defaults such as leave structures and tax slabs.',
        ],
      },
      {
        id: 18,
        q: 'Built for growth',
        a: [
          'The platform is a fully automated multi-tenant B2B onboarding pipeline.',
          'It supports scaling the SaaS business while handling the heavy lifting of provisioning.',
          'The platform is built for growth, not just for one company setup.',
        ],
      },
    ],
  };

  return (
    <>
      <SEO
        title="HR Platform"
        description="Next-generation HR Management Platform for modern teams."
      />
      <div className="hr-platform-container">
        {/* 1. Hero Section */}
        <section className="hr-hero">
          <div className="hr-hero-content">
            <div className="hr-pill-badge">MAD HR</div>
            <AnimatedHeading as="h1" className="hr-headline">
              Run payroll in minutes, not weekends.
            </AnimatedHeading>
            <div className="hr-cta-group">
              <StarfieldButton
                label="GET IN TOUCH"
                link={WHATSAPP_URL}
                newTab={true}
                padding="16px 36px"
                rounded={100}
                font={{ fontSize: 14, fontFamily: 'Inter', fontWeight: 600 }}
              />
              <button className="hr-btn-text">
                LAUNCH IN TERMINAL <ArrowRight size={16} />
              </button>
            </div>
          </div>

          <div className="hr-hero-video-wrapper">
            {isMobile ? (
              <MobileScrollVideo previewSrc={hrHeroVideo} variant="hr-hero" />
            ) : (
              <motion.div
                className="hr-video-placeholder"
                style={{ scale: desktopScale, borderRadius: desktopRadius, overflow: 'hidden' }}
              >
                <video
                  src={hrHeroVideo}
                  autoPlay
                  loop
                  muted
                  playsInline
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </motion.div>
            )}
          </div>
        </section>

        {/* 2. Wavy Icon Slider */}
        <section className="hr-icon-slider">
          <div className="hr-icon-track">
            {/* Repeated multiple times to ensure enough width for seamless -50% scroll */}
            {[1, 2, 3, 4, 5, 6, 7, 8].map((group) => (
              <div key={group} className="hr-icon-group">
                {[Users, Shield, Zap, TrendingUp, Search, Target, Database, CheckCircle2].map(
                  (Icon, idx) => (
                    <div key={idx} className={`hr-icon-bubble hr-wave-${idx % 4}`}>
                      <Icon size={24} color="rgba(255,255,255,0.7)" />
                    </div>
                  ),
                )}
              </div>
            ))}
          </div>
        </section>

        {/* 3. Discovery Explorer */}
        <DiscoveryExplorer tabs={tabs} content={discoveryContent} />

        {/* 4. Product Snapshot */}
        <section className="hr-snapshot" id="capabilities">
          <AnimatedHeading as="h2" className="hr-section-title">
            Product Snapshot
          </AnimatedHeading>
          <div className="hr-bento-grid">
            <div className="hr-bento-card">
              <div
                className="hr-neon-wrapper"
                style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }}
              >
                <NeonBorder rounded={12} />
              </div>
              <div className="hr-bento-content">
                <h3>Automated "No-Pay" Engine</h3>
                <p>
                  Instantly calculates exact local deductions automatically, every single time
                  without parallel Excel sheets.
                </p>
              </div>
            </div>
            <div className="hr-bento-card">
              <div
                className="hr-neon-wrapper"
                style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }}
              >
                <NeonBorder rounded={12} />
              </div>
              <div className="hr-bento-content">
                <h3>Real-Time CEFTS Payouts</h3>
                <p>
                  Generate bank files optimized for LankaPay's real-time network instead of weekend
                  batch waiting.
                </p>
              </div>
            </div>
            <div className="hr-bento-card wide">
              <div
                className="hr-neon-wrapper"
                style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }}
              >
                <NeonBorder rounded={12} />
              </div>
              <div className="hr-bento-content">
                <h3>Zero-Trust Security & RBAC</h3>
                <p>
                  Semantic Role-Based Access Control physically isolates data down to the row,
                  preventing accidental exposure of sensitive payroll logs to junior admins.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Workflow */}
        <HowWeWork
          title="Workflow"
          steps={[
            {
              id: 1,
              title: 'Register & Verify',
              description:
                'Skip the mandatory sales calls. Self-register, click the email verification link, and your dedicated cloud environment is instantly provisioned.',
              align: 'right',
            },
            {
              id: 2,
              title: 'Pre-Loaded Defaults',
              description:
                'Your environment is automatically seeded with Sri Lankan statutory defaults (14/7/7 leave, EPF/ETF brackets). Invite your employees and go.',
              align: 'left',
            },
            {
              id: 3,
              title: 'Run Payroll instantly',
              description:
                "The automated No-Pay engine runs the math. Generate bank files optimized for LankaPay's real-time CEFTS network instantly.",
              align: 'right',
            },
          ]}
        />
      </div>
    </>
  );
};

export default HRPlatform;
