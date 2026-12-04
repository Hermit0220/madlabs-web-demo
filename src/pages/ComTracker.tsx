import SEO from '../components/SEO';
import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  DollarSign,
  Users,
  BarChart2,
  Award,
  TrendingUp,
  Percent,
  Calculator,
  FileText,
} from 'lucide-react';
import comTrackerHero from '../assets/images/com-tracker-hero.jpg';
import {
  NeonBorder,
  StarfieldButton,
  AnimatedHeading,
  MobileScrollVideo,
  DiscoveryExplorer,
} from '../components/ui';
import HowWeWork from '../components/landing/HowWeWork';
import { WHATSAPP_URL } from '../constants/contact';
import './HRPlatform.css';

const ComTracker: React.FC = () => {
  // Responsive state
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const { scrollY } = useScroll();

  const desktopScale = useTransform(scrollY, [0, 500], [1, 1.8]);

  const desktopRadius = useTransform(scrollY, [0, 500], ['20px', '0px']);

  const tabs = [
    'The problem',
    'Commission engine',
    'Rep visibility',
    'Manager tools',
    'Payroll sync',
    'Dispute handling',
  ];

  const discoveryContent: Record<string, { id: number; q: string; a: string[] }[]> = {
    'The problem': [
      {
        id: 1,
        q: 'Commission disputes destroy team morale',
        a: [
          "Salespeople who don't trust their commission statements spend time auditing spreadsheets instead of selling.",
          'Com Tracker provides a transparent, real-time commission ledger every rep can verify themselves.',
          'Disputes drop because every calculation is visible, auditable, and timestamped.',
        ],
      },
      {
        id: 2,
        q: 'Manual calculation is slow and error-prone',
        a: [
          'Finance teams spend days each month reconciling deals, applying tier rules, and generating payslips.',
          'A single formula error in a spreadsheet cascades into wrong payments across the whole team.',
          'Com Tracker calculates commissions automatically the moment a deal is marked closed-won.',
        ],
      },
      {
        id: 3,
        q: 'No mid-month visibility',
        a: [
          'Sales reps discover their earnings only when payroll runs -- often weeks after they closed the deal.',
          'Without real-time commission tracking, motivation and pipeline focus suffer.',
          'Com Tracker shows reps their running total, projected payout, and remaining quota gap in real time.',
        ],
      },
    ],
    'Commission engine': [
      {
        id: 4,
        q: 'Tiered and accelerator plans',
        a: [
          'Define commission rates that increase as reps cross quota thresholds -- all without spreadsheet formulas.',
          'Accelerators activate automatically when a rep hits 100%, 120%, or any custom milestone.',
          'Multiple plans can run simultaneously for different product lines or regions.',
        ],
      },
      {
        id: 5,
        q: 'Retroactive adjustments',
        a: [
          'When a deal is upsized, cancelled, or returned, commission recalculates automatically.',
          'A full adjustment history is attached to every affected payslip so reps see exactly why a number changed.',
          'Finance approves or rejects retroactive changes with a single click, with notes for the audit trail.',
        ],
      },
      {
        id: 6,
        q: 'Multi-currency and multi-entity',
        a: [
          'Commission plans can operate in any currency and convert at configurable exchange rates.',
          'Separate legal entities -- different countries, different tax rules -- each run isolated commission ledgers.',
          'Consolidated reporting rolls every entity into one executive view.',
        ],
      },
    ],
    'Rep visibility': [
      {
        id: 7,
        q: 'Personal earnings dashboard',
        a: [
          'Each rep has a private dashboard showing closed deals, applied commission rates, and total earned to date.',
          'A live projection estimates end-of-month payout based on the current pipeline.',
          'Historical statements are downloadable as PDFs for personal records.',
        ],
      },
      {
        id: 8,
        q: 'Quota progress rings',
        a: [
          'Visual completion rings show percentage of quota achieved and the gap to the next accelerator tier.',
          'Daily updates keep motivation visible without logging into a CRM.',
          'Team leaderboard mode is opt-in -- managers can enable or disable competitive visibility.',
        ],
      },
      {
        id: 9,
        q: 'Deal-level drill-down',
        a: [
          'Tap any deal to see the exact calculation: deal value, product multiplier, tier applied, and gross commission.',
          'Reps can raise a query on a specific deal directly from the drill-down view.',
          'Query threads are visible to both rep and manager for fast resolution.',
        ],
      },
    ],
    'Manager tools': [
      {
        id: 10,
        q: 'Team overview and leaderboards',
        a: [
          "See every rep's quota attainment, commission earned, and projected payout on one screen.",
          'Filter by region, product line, or custom segment.',
          'Export snapshots for pipeline reviews and board presentations.',
        ],
      },
      {
        id: 11,
        q: 'Plan modelling',
        a: [
          'Simulate what a new commission plan would cost and pay out before rolling it live.',
          'Back-test against historical deal data to validate assumptions.',
          'Phased rollouts let you run two plans in parallel during a transition period.',
        ],
      },
      {
        id: 12,
        q: 'Approval workflows',
        a: [
          'Non-standard deals -- discounts, custom terms -- require manager sign-off before commission is recognised.',
          'Approvals route through a configurable chain and are logged with timestamps.',
          'Escalation paths prevent bottlenecks when a primary approver is unavailable.',
        ],
      },
    ],
    'Payroll sync': [
      {
        id: 13,
        q: 'MAD HR integration',
        a: [
          'ACMS natively pushes finalised commission values into MAD HR at period close.',
          'One click triggers the payroll run -- no manual data entry between systems.',
          'Discrepancies between the two systems surface as alerts before payroll is processed.',
        ],
      },
      {
        id: 14,
        q: 'CEFTS-ready payouts',
        a: [
          'Commission amounts feed directly into bank file generation for LankaPay CEFTS transfers.',
          'Reps receive commission on the same day payroll runs -- not a batch later.',
          "Payment receipts are automatically attached to the rep's commission statement.",
        ],
      },
      {
        id: 15,
        q: 'External payroll export',
        a: [
          'For teams not using MAD HR, export commission data as CSV or via API.',
          'Column mapping supports the input format of major payroll platforms.',
          'Scheduled exports run automatically at period close.',
        ],
      },
    ],
    'Dispute handling': [
      {
        id: 16,
        q: 'Structured dispute workflow',
        a: [
          'Reps raise disputes against specific deals directly in the app, with a required explanation.',
          'Managers receive an in-app notification and can approve, reject, or escalate.',
          'All dispute communications are logged in-thread -- no email chains to chase.',
        ],
      },
      {
        id: 17,
        q: 'Resolution SLA tracking',
        a: [
          'Set target resolution times -- 48 hours, 5 business days -- and the system tracks compliance.',
          'Overdue disputes escalate automatically to senior management.',
          'Monthly dispute rate reports help finance identify systemic plan ambiguities.',
        ],
      },
      {
        id: 18,
        q: 'Immutable audit trail',
        a: [
          'Every commission event -- calculation, adjustment, dispute, payment -- is written to an append-only log.',
          'The audit trail is exportable for legal or compliance review.',
          'Data cannot be modified retroactively without creating a visible correction entry.',
        ],
      },
    ],
  };

  return (
    <>
      <SEO
        title="Com Tracker"
        description="Comprehensive commission tracking and analytics for modern teams."
      />
      <div className="hr-platform-container">
        {/* 1. Hero */}
        <section className="hr-hero">
          <div className="hr-hero-content">
            <div className="hr-pill-badge">ACMS</div>
            <AnimatedHeading as="h1" className="hr-headline">
              Commission tracking your sales team will actually trust.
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
                SEE LIVE DEMO <ArrowRight size={16} />
              </button>
            </div>
          </div>

          <div className="hr-hero-video-wrapper">
            {isMobile ? (
              <MobileScrollVideo posterSrc={comTrackerHero} />
            ) : (
              <motion.div
                className="hr-video-placeholder"
                style={{ scale: desktopScale, borderRadius: desktopRadius, overflow: 'hidden' }}
              >
                <img
                  src={comTrackerHero}
                  alt="Com Tracker Dashboard"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </motion.div>
            )}
          </div>
        </section>

        {/* 2. Icon Slider */}
        <section className="hr-icon-slider">
          <div className="hr-icon-track">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((group) => (
              <div key={group} className="hr-icon-group">
                {[
                  DollarSign,
                  Users,
                  BarChart2,
                  Award,
                  TrendingUp,
                  Percent,
                  Calculator,
                  FileText,
                ].map((Icon, idx) => (
                  <div key={idx} className={`hr-icon-bubble hr-wave-${idx % 4}`}>
                    <Icon size={24} color="rgba(255,255,255,0.7)" />
                  </div>
                ))}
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
                <h3>Real-Time Earnings Ledger</h3>
                <p>
                  Every rep sees their commission the moment a deal closes. Tiered plans,
                  accelerators, and adjustments are calculated automatically without a single
                  spreadsheet.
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
                <h3>Structured Dispute Workflow</h3>
                <p>
                  Reps raise queries on specific deals. Managers resolve in-thread. An immutable
                  audit log records every calculation, adjustment, and resolution.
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
                <h3>Native MAD HR Payroll Sync</h3>
                <p>
                  Finalised commission values push directly into MAD HR at period close. One click
                  runs payroll, and with CEFTS integration, reps receive payment the same day. No
                  CSV exports, no manual reconciliation between systems.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Workflow */}
        <HowWeWork
          title="How it works"
          steps={[
            {
              id: 1,
              title: 'Configure your plan',
              description:
                'Define tiers, accelerators, and multipliers for every product line using the no-code plan builder. Simulate payouts against historical data before going live.',
              align: 'right',
            },
            {
              id: 2,
              title: 'Close deals, earn automatically',
              description:
                'The moment a deal is marked closed-won in your CRM, commission calculates instantly. Reps see their updated earnings and quota progress in real time.',
              align: 'left',
            },
            {
              id: 3,
              title: 'Pay with one click',
              description:
                'At period close, push finalised commission to MAD HR payroll or export to any external system. CEFTS integration means payment lands the same day payroll runs.',
              align: 'right',
            },
          ]}
        />
      </div>
    </>
  );
};

export default ComTracker;
