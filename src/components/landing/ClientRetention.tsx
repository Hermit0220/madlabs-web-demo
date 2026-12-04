import React from 'react';
import { GradientText } from '../ui/GradientText';
import { Workflow, Crown } from 'lucide-react';
import './ClientRetention.css';

const ClientRetention: React.FC = () => {
  return (
    <section className="client-retention-section">
      {/* Floating polygon decorations */}
      <div className="polygon top-right-poly"></div>
      <div className="polygon bottom-left-poly"></div>
      <div className="polygon mid-left-poly"></div>

      <div className="client-retention-inner">
        <div className="heading-block">
          <h2 className="title">
            <span className="line-1">THIS IS WHY OUR</span>
            <br />
            <GradientText colors={['#711ec1', '#c084fc', '#a855f7']} className="line-2">
              CLIENT RETENTION
            </GradientText>
            <br />
            <GradientText colors={['#a855f7', '#711ec1']} className="line-3">
              IS 100%.
            </GradientText>
          </h2>
          <div className="divider"></div>
        </div>

        <div className="body-grid">
          <div className="left-col">
            <p className="question-text">
              <span className="white-text">Every system we build starts with one question: </span>
              <span className="purple-text">how do you actually work?</span>
            </p>
          </div>
          <div className="right-col">
            <div className="info-card">
              <div className="icon-wrapper">
                <Workflow size={32} strokeWidth={1.5} color="#a855f7" />
              </div>
              <p className="card-text">
                If you import data via CSV, we support CSV. If your team manages approvals over
                email, we build around that...
              </p>
            </div>
            <div className="info-card">
              <div className="icon-wrapper">
                <Crown size={32} strokeWidth={1.5} color="#a855f7" />
              </div>
              <p className="card-text">
                We craft tailored software that doesn't disrupt your organization, but empowers it
                to perform at its peak. Your rules, your process.
              </p>
            </div>
          </div>
        </div>

        <div className="bottom-tagline">
          Not because we lock anyone in. Because we get it right.
        </div>
      </div>
    </section>
  );
};

export default ClientRetention;
