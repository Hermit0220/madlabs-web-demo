import SEO from '../components/SEO';
import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  BarChart2,
  Target,
  TrendingUp,
  Activity,
  Bell,
  Layers,
  Cpu,
  Eye,
} from 'lucide-react';
import kpiHero from '../assets/images/kpi-hero.jpg';
import kpiHeroVideo from '../assets/videos/kpi-hero-video.mp4';
import {
  NeonBorder,
  StarfieldButton,
  AnimatedHeading,
  MobileScrollVideo,
  DiscoveryExplorer,
} from '../components/ui';
import HowWeWork from '../components/landing/HowWeWork';
import { WHATSAPP_URL } from '../constants/contact';
import './KPITracker.css';

const KPITracker: React.FC = () => {
  // Responsive state
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const tabs = [
    'The problem',
    'Data & analytics',
    'Alerts & goals',
    'Integrations',
    'Team visibility',
    'Scalability',
  ];

  const discoveryContent: Record<string, { id: number; q: string; a: string[] }[]> = {
    'The problem': [
      {
        id: 1,
        q: 'KPIs scattered across spreadsheets',
        a: [
          'Most teams track performance in disconnected Excel files, emailed reports, and outdated dashboards.',
          "By the time a manager reviews last week's numbers, the opportunity to course-correct has passed.",
          'MAD Pulse KPI Tracker centralises every metric into one live, role-aware view.',
        ],
      },
      {
        id: 2,
        q: 'No real-time visibility',
        a: [
          'Traditional reporting is retrospective — you see what happened, not what is happening.',
          'Real-time KPI monitoring lets teams respond to drops the moment they occur.',
          'Automated alerts fire before a metric becomes a crisis.',
        ],
      },
      {
        id: 3,
        q: 'Manual report generation wastes hours',
        a: [
          'Analysts spend up to 30% of their week pulling numbers from multiple systems and formatting slides.',
          'MAD Pulse auto-generates shareable performance reports on schedule.',
          'Free your team to act on insights rather than produce them.',
        ],
      },
    ],
    'Data & analytics': [
      {
        id: 4,
        q: 'Live metric streaming',
        a: [
          'Every dashboard widget updates in real time as underlying data changes.',
          'No page refreshes, no stale snapshots — the number you see is the number that is true right now.',
          'Supports custom refresh intervals down to the second for high-velocity metrics.',
        ],
      },
      {
        id: 5,
        q: 'Trend forecasting',
        a: [
          'Built-in trend lines and moving averages surface the direction of a KPI, not just its current value.',
          'Predictive bands show where a metric is likely to land by end of week, month, or quarter.',
          'Early warnings prevent surprises on reporting day.',
        ],
      },
      {
        id: 6,
        q: 'Custom calculation engine',
        a: [
          'Define composite KPIs using formulas that combine raw metrics from any connected source.',
          'No SQL required — the formula builder uses plain language operators.',
          'Version-control your metric definitions so historical comparisons stay consistent.',
        ],
      },
    ],
    'Alerts & goals': [
      {
        id: 7,
        q: 'Threshold-based alerting',
        a: [
          'Set upper and lower bounds for any KPI and receive instant notifications when a value crosses the line.',
          'Alerts route to Slack, email, or in-app — wherever your team lives.',
          'Snooze, escalate, or acknowledge alerts without leaving the dashboard.',
        ],
      },
      {
        id: 8,
        q: 'Cascading goal trees',
        a: [
          'Company-level OKRs break down into department targets, then into individual KPIs automatically.',
          'Progress rolls up the tree so leadership always sees aggregate health without manual collation.',
          'Misalignment between team and company goals is visible at a glance.',
        ],
      },
      {
        id: 9,
        q: 'Historical goal tracking',
        a: [
          'Every goal period is archived with its final attainment percentage.',
          'Review past cycles to calibrate future targets and understand seasonal patterns.',
          'Export goal history for board reporting or investor updates.',
        ],
      },
    ],
    Integrations: [
      {
        id: 10,
        q: 'One-click data source connectors',
        a: [
          'Connect to Google Analytics, Shopify, Salesforce, PostgreSQL, and 50+ sources in minutes.',
          'No custom ETL pipelines or engineering sprints required.',
          'OAuth-based authentication means credentials are never stored in plain text.',
        ],
      },
      {
        id: 11,
        q: 'Webhook and API support',
        a: [
          'Push KPI data from any internal system via a REST API or webhook endpoint.',
          'Bidirectional: export aggregated metrics to downstream tools like BI platforms.',
          'Rate limits and retry logic are handled by the platform — not your engineers.',
        ],
      },
      {
        id: 12,
        q: 'CSV and manual upload',
        a: [
          'For sources without an API, drag-and-drop CSV ingestion keeps the dashboard up to date.',
          'Column mapping is remembered, so recurring uploads take seconds.',
          'Validation catches format errors before they pollute your metrics.',
        ],
      },
    ],
    'Team visibility': [
      {
        id: 13,
        q: 'Role-based dashboard views',
        a: [
          'Executives see company-wide rollups. Managers see team metrics. Individuals see their own KPIs.',
          'The same platform serves every level without requiring separate tools.',
          'Sensitive financial KPIs are hidden from roles without explicit permission.',
        ],
      },
      {
        id: 14,
        q: 'Shareable public links',
        a: [
          'Generate a read-only link to any dashboard for stakeholders outside the organisation.',
          'Links expire automatically and can be revoked instantly.',
          'No account required for viewers — just open the link.',
        ],
      },
      {
        id: 15,
        q: 'Collaboration and annotations',
        a: [
          'Leave comments on any data point to capture context alongside the number.',
          'Tag teammates in threads to trigger notifications and drive action.',
          'Annotations are versioned, so you can see who said what and when.',
        ],
      },
    ],
    Scalability: [
      {
        id: 16,
        q: 'Multi-tenant architecture',
        a: [
          'Each organisation operates in a fully isolated environment.',
          'Adding a new business unit takes seconds — no infrastructure work.',
          'Tenant data is isolated at the database level, not just the application layer.',
        ],
      },
      {
        id: 17,
        q: 'High-volume ingestion',
        a: [
          'The platform handles millions of metric events per day without degradation.',
          'Time-series optimised storage keeps historical queries fast even at scale.',
          'Horizontal scaling is automatic — no manual capacity planning.',
        ],
      },
      {
        id: 18,
        q: 'Enterprise SLA',
        a: [
          '99.9% uptime guaranteed with transparent status pages.',
          'SOC 2 Type II compliance in progress for enterprise customers.',
          'Dedicated support channel with < 4-hour response time on business-critical issues.',
        ],
      },
    ],
  };

  return (
    <>
      <SEO
        title="KPI Tracker"
        description="Monitor, analyze, and optimize your key performance indicators in real-time."
      />
      <div className="kpi-container">
        {/* 1. Hero Section */}
        <section className="kpi-hero">
          <div className="kpi-hero-content">
            <div className="kpi-pill-badge">MAD PULSE</div>
            <AnimatedHeading as="h1" className="kpi-headline">
              Real-time performance intelligence for teams that move fast.
            </AnimatedHeading>
            <div className="kpi-cta-group">
              <StarfieldButton
                label="GET IN TOUCH"
                link={WHATSAPP_URL}
                newTab={true}
                padding="16px 36px"
                rounded={100}
                font={{ fontSize: 14, fontFamily: 'Inter', fontWeight: 600 }}
              />
              <button className="kpi-btn-text">
                SEE LIVE DEMO <ArrowRight size={16} />
              </button>
            </div>
          </div>

          <div className="kpi-hero-video-wrapper">
            {isMobile ? (
              <MobileScrollVideo previewSrc={kpiHeroVideo} posterSrc={kpiHero} variant="hr-hero" />
            ) : (
              <div className="kpi-video-placeholder">
                <video
                  src={kpiHeroVideo}
                  poster={kpiHero}
                  autoPlay
                  loop
                  muted
                  playsInline
                  aria-label="KPI Tracker Interface"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
            )}
          </div>
        </section>

        {/* 2. Icon Slider */}
        <section className="kpi-icon-slider">
          <div className="kpi-icon-track">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((group) => (
              <div key={group} className="kpi-icon-group">
                {[BarChart2, Target, TrendingUp, Activity, Bell, Layers, Cpu, Eye].map(
                  (Icon, idx) => (
                    <div key={idx} className={`kpi-icon-bubble kpi-wave-${idx % 4}`}>
                      <Icon size={24} color="rgba(14,207,207,0.8)" />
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
        <section className="kpi-snapshot" id="capabilities">
          <AnimatedHeading as="h2" className="kpi-section-title">
            Product Snapshot
          </AnimatedHeading>
          <div className="kpi-bento-grid">
            <div className="kpi-bento-card">
              <div
                className="kpi-neon-wrapper"
                style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }}
              >
                <NeonBorder rounded={12} />
              </div>
              <div className="kpi-bento-content">
                <h3>Live Dashboard Engine</h3>
                <p>
                  Every widget streams real-time data. No manual refreshes, no stale numbers — what
                  you see is what is true right now.
                </p>
              </div>
            </div>
            <div className="kpi-bento-card">
              <div
                className="kpi-neon-wrapper"
                style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }}
              >
                <NeonBorder rounded={12} />
              </div>
              <div className="kpi-bento-content">
                <h3>Smart Alerting</h3>
                <p>
                  Threshold-based alerts route to Slack, email, or in-app the moment a KPI crosses
                  your defined boundary.
                </p>
              </div>
            </div>
            <div className="kpi-bento-card wide">
              <div
                className="kpi-neon-wrapper"
                style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }}
              >
                <NeonBorder rounded={12} />
              </div>
              <div className="kpi-bento-content">
                <h3>Cascading OKR Trees & Role-Aware Views</h3>
                <p>
                  Company OKRs cascade into department targets and individual KPIs automatically.
                  Every role — executive, manager, individual — sees exactly what they need, with
                  sensitive data isolated by permission.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 5. How it Works */}
        <HowWeWork
          title="How it works"
          steps={[
            {
              id: 1,
              title: 'Connect your data',
              description:
                'Link your existing tools in minutes — Google Analytics, Salesforce, databases, or a custom API. No ETL pipelines or engineering sprints needed.',
              align: 'right',
            },
            {
              id: 2,
              title: 'Build your dashboards',
              description:
                'Drag widgets onto a canvas, define composite KPIs with the formula builder, and set goal targets that cascade down to every team member.',
              align: 'left',
            },
            {
              id: 3,
              title: 'Act on live insights',
              description:
                'Receive threshold alerts the moment a KPI moves, share read-only links with stakeholders, and annotate data points with context — all in real time.',
              align: 'right',
            },
          ]}
        />
      </div>
    </>
  );
};

export default KPITracker;
