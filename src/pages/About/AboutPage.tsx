import React from 'react';
import { ShieldCheck, Cpu, Database, Server, Zap, CheckCircle2 } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', maxWidth: '1000px', margin: '0 auto' }}>
      {/* Header */}
      <div>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>About the System Architecture</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Enterprise B2B Machine Learning Subscription Cancellation Prediction Engine</p>
      </div>

      {/* Purpose Panel */}
      <div className="glass-panel" style={{ padding: '32px' }}>
        <h2 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '12px', color: '#818CF8' }}>
          Project Objective & Target Domain
        </h2>
        <p style={{ fontSize: '0.95rem', color: '#F9FAFB', lineHeight: 1.6, marginBottom: '16px' }}>
          This internal platform provides Business Analysts, Customer Success Specialists, CRM teams, and Retention Managers with early machine learning warnings regarding customer subscription cancellation risks.
        </p>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
          Designed for digital subscription ecosystems including OTT streaming platforms (Netflix, Spotify, JioHotstar), SaaS software providers (Microsoft 365, Adobe), cloud services, and online learning platforms.
        </p>
      </div>

      {/* Workflow Grid */}
      <div className="grid-responsive" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
        <div className="glass-panel" style={{ padding: '24px' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(99,102,241,0.15)', color: '#818CF8', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '14px' }}>
            <Database size={20} />
          </div>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '8px' }}>1. Data Ingestion</h3>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
            Consolidates customer profile parameters, monthly contract details, streaming device usage, and support ticket logs into MongoDB.
          </p>
        </div>

        <div className="glass-panel" style={{ padding: '24px' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(245,158,11,0.15)', color: '#FDE047', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '14px' }}>
            <Cpu size={20} />
          </div>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '8px' }}>2. ML Model Inference</h3>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
            Evaluates inputs against trained Random Forest & Deep Neural Network models to generate exact cancellation probabilities.
          </p>
        </div>

        <div className="glass-panel" style={{ padding: '24px' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(16,185,129,0.15)', color: '#6EE7B7', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '14px' }}>
            <Zap size={20} />
          </div>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '8px' }}>3. Proactive Retention</h3>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
            Delivers actionable AI recommendations and automates retention campaign discount triggers to reduce churn.
          </p>
        </div>
      </div>
    </div>
  );
};
