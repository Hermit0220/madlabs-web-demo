import SEO from '../components/SEO';
import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  Bot,
  Brain,
  Sparkles,
  MessageSquare,
  Mic,
  Globe,
  Shield,
  Zap,
} from 'lucide-react';
import aiPersonaHero from '../assets/images/ai-persona-hero.jpg';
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

const AIPersona: React.FC = () => {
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
    'Persona design',
    'Knowledge base',
    'Multi-channel',
    'Privacy & safety',
    'Enterprise fit',
  ];

  const discoveryContent: Record<string, { id: number; q: string; a: string[] }[]> = {
    'The problem': [
      {
        id: 1,
        q: 'Generic chatbots damage brand trust',
        a: [
          'Off-the-shelf AI assistants reply with identical, robotic tones regardless of brand identity.',
          'Customers immediately detect the mismatch — and disengage.',
          'AI Persona lets you define a unique voice, personality, and knowledge domain your audience actually connects with.',
        ],
      },
      {
        id: 2,
        q: 'Hallucinations erode credibility',
        a: [
          'General-purpose LLMs confidently make up facts outside their training data.',
          'AI Persona grounds every response in your verified knowledge base.',
          'Answers outside the knowledge scope trigger a graceful fallback rather than a confident fabrication.',
        ],
      },
      {
        id: 3,
        q: 'High integration cost',
        a: [
          'Deploying a custom AI assistant typically requires weeks of engineering, prompt tuning, and infrastructure.',
          'AI Persona provides a no-code persona builder and one-line embed script.',
          'Go from concept to live assistant in hours, not months.',
        ],
      },
    ],
    'Persona design': [
      {
        id: 4,
        q: 'Voice and tone configuration',
        a: [
          "Define your AI's personality along axes: formal–casual, concise–verbose, empathetic–direct.",
          'Upload sample conversations to fine-tune tone matching.',
          'Preview responses in real time as you adjust sliders — no prompting expertise needed.',
        ],
      },
      {
        id: 5,
        q: 'Avatar and name customisation',
        a: [
          'Assign a name, avatar image, and accent colour that match your brand guidelines.',
          'The persona persists across all channels — web chat, mobile, and API.',
          'Dark and light theme variants are generated automatically.',
        ],
      },
      {
        id: 6,
        q: 'Scenario scripting',
        a: [
          'Define high-stakes conversation paths — complaints, refunds, escalations — with scripted guardrails.',
          'The AI follows the script where precision matters and improvises naturally elsewhere.',
          'Scripts are version-controlled and auditable.',
        ],
      },
    ],
    'Knowledge base': [
      {
        id: 7,
        q: 'Document ingestion',
        a: [
          'Upload PDFs, Word docs, help articles, and FAQs — the system indexes them automatically.',
          'Supports incremental updates: add a new policy document and the AI knows it within minutes.',
          'Chunking and embedding are handled by the platform, not your engineering team.',
        ],
      },
      {
        id: 8,
        q: 'Retrieval-augmented generation (RAG)',
        a: [
          'Every response is grounded in your indexed documents via semantic search.',
          'Source attribution shows users which document an answer was drawn from.',
          "Confidence scores surface when the knowledge base doesn't fully cover a query.",
        ],
      },
      {
        id: 9,
        q: 'Continuous learning pipeline',
        a: [
          'Flag low-quality responses for review and the model automatically learns from corrections.',
          'A/B testing lets you compare persona versions on live traffic before a full rollout.',
          'Audit logs track every update to the knowledge base and model behaviour.',
        ],
      },
    ],
    'Multi-channel': [
      {
        id: 10,
        q: 'Web widget and mobile SDK',
        a: [
          'Embed the AI Persona on any website with a single script tag.',
          'Native iOS and Android SDKs bring the same persona to mobile apps.',
          'Styling is fully customisable via a CSS-in-JS theming layer.',
        ],
      },
      {
        id: 11,
        q: 'WhatsApp and Messenger integration',
        a: [
          'Connect AI Persona to WhatsApp Business and Facebook Messenger with OAuth in minutes.',
          'The same knowledge base and persona definition powers every channel.',
          'Message threading and session context carry across channels when a user switches.',
        ],
      },
      {
        id: 12,
        q: 'REST API for custom surfaces',
        a: [
          'Send a query, get a grounded response — use it inside internal tools, voice UIs, or kiosks.',
          'Streaming responses supported for low-latency real-time experiences.',
          'Detailed token usage and latency metrics in the developer console.',
        ],
      },
    ],
    'Privacy & safety': [
      {
        id: 13,
        q: 'PII redaction',
        a: [
          'Personal identifiable information is automatically detected and redacted in logs.',
          'Users can request data deletion — their conversation history is purged immediately.',
          'Zero-knowledge mode available: no conversation data stored at all.',
        ],
      },
      {
        id: 14,
        q: 'Content moderation',
        a: [
          'Built-in toxicity and jailbreak classifiers run on every query before LLM processing.',
          'Blocked queries log a reason code without exposing the raw attempt.',
          'Custom blocklists and allowlists for domain-specific terminology.',
        ],
      },
      {
        id: 15,
        q: 'Compliance and audit',
        a: [
          'Full conversation logs with timestamps are retained for configurable periods.',
          'Export logs in SIEM-compatible formats for compliance workflows.',
          'Role-based access to logs ensures only authorised personnel can review conversations.',
        ],
      },
    ],
    'Enterprise fit': [
      {
        id: 16,
        q: 'Multi-workspace management',
        a: [
          'Create isolated workspaces for different brands, products, or regions under one account.',
          'Each workspace has its own persona, knowledge base, and access controls.',
          'Centralised billing and usage reporting across all workspaces.',
        ],
      },
      {
        id: 17,
        q: 'SSO and SCIM provisioning',
        a: [
          'Integrate with Okta, Azure AD, or any SAML 2.0 provider for single sign-on.',
          'SCIM 2.0 automates user provisioning and de-provisioning at scale.',
          'Just-in-time provisioning means new employees get access instantly on first login.',
        ],
      },
      {
        id: 18,
        q: 'SLA and dedicated support',
        a: [
          '99.95% uptime SLA with financial credits for downtime.',
          'Dedicated customer success manager for enterprise accounts.',
          'Priority access to new features and private beta programmes.',
        ],
      },
    ],
  };

  return (
    <>
      <SEO
        title="AI Persona"
        description="AI Persona infrastructure for automated, lifelike customer interactions."
      />
      <div className="hr-platform-container">
        {/* 1. Hero */}
        <section className="hr-hero">
          <div className="hr-hero-content">
            <div className="hr-pill-badge">VOX AI</div>
            <AnimatedHeading as="h1" className="hr-headline">
              Build an AI that speaks with your brand&apos;s voice, not a generic one.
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
                SEE IT IN ACTION <ArrowRight size={16} />
              </button>
            </div>
          </div>

          <div className="hr-hero-video-wrapper">
            {isMobile ? (
              <MobileScrollVideo posterSrc={aiPersonaHero} />
            ) : (
              <motion.div
                className="hr-video-placeholder"
                style={{ scale: desktopScale, borderRadius: desktopRadius, overflow: 'hidden' }}
              >
                <img
                  src={aiPersonaHero}
                  alt="AI Persona Interface"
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
                {[Bot, Brain, Sparkles, MessageSquare, Mic, Globe, Shield, Zap].map((Icon, idx) => (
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
                <h3>No-Code Persona Builder</h3>
                <p>
                  Define voice, tone, and personality through sliders and sample conversations.
                  Preview live responses without writing a single line of prompt code.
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
                <h3>RAG-Grounded Responses</h3>
                <p>
                  Every answer is drawn from your verified knowledge base via retrieval-augmented
                  generation — no hallucinations, with source citations.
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
                <h3>Omnichannel Deployment & Enterprise Safety</h3>
                <p>
                  Deploy one persona to web, mobile, WhatsApp, and Messenger simultaneously.
                  Built-in PII redaction, toxicity filtering, and full audit logging keep every
                  conversation compliant and safe.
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
              title: 'Design your persona',
              description:
                'Name it, give it a voice, upload your brand guidelines. The no-code builder handles prompt engineering automatically — you just set the personality.',
              align: 'right',
            },
            {
              id: 2,
              title: 'Upload your knowledge',
              description:
                'Drop in PDFs, help articles, and FAQs. The platform indexes and embeds them instantly. Add new documents anytime and the AI knows them within minutes.',
              align: 'left',
            },
            {
              id: 3,
              title: 'Deploy everywhere',
              description:
                'One embed script for web, one SDK for mobile, one API for everything else. Your persona goes live across all channels simultaneously — same voice, same knowledge.',
              align: 'right',
            },
          ]}
        />
      </div>
    </>
  );
};

export default AIPersona;
