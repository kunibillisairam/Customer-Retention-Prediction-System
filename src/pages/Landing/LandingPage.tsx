import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Zap, BarChart2, Users, ArrowRight, Lock, Server, Cpu } from 'lucide-react';
import { motion } from 'framer-motion';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: '100vh', background: '#0B0F19', color: '#F9FAFB', overflowX: 'hidden' }}>
      {/* Top Header */}
      <header style={{
        maxWidth: '1300px',
        margin: '0 auto',
        padding: '24px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #6366F1, #8B5CF6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 6px 16px rgba(99, 102, 241, 0.3)'
          }}>
            <ShieldCheck size={24} color="#FFF" />
          </div>
          <span style={{ fontSize: '1.25rem', fontWeight: 800, letterSpacing: '-0.02em' }}>RetainAI Enterprise</span>
        </div>

        <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
          <button onClick={() => navigate('/login')} className="btn btn-secondary">
            Employee Portal
          </button>
          <button onClick={() => navigate('/login')} className="btn btn-primary">
            Sign In <ArrowRight size={16} />
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section style={{ maxWidth: '1100px', margin: '60px auto', textAlign: 'center', padding: '0 24px' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 16px',
            borderRadius: '30px',
            background: 'rgba(99, 102, 241, 0.12)',
            border: '1px solid rgba(99, 102, 241, 0.3)',
            color: '#818CF8',
            fontSize: '0.85rem',
            fontWeight: 700,
            marginBottom: '24px'
          }}>
            <Zap size={14} /> Internal Machine Learning Platform for B2B Subscription Services
          </span>

          <h1 style={{
            fontSize: 'clamp(2.5rem, 5vw, 4.2rem)',
            fontWeight: 800,
            lineHeight: 1.12,
            letterSpacing: '-0.03em',
            marginBottom: '24px'
          }}>
            Predict Customer Churn Before It Happens. <br />
            <span style={{
              background: 'linear-gradient(135deg, #6366F1 0%, #A855F7 50%, #EC4899 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>Proactive Retention Intelligence</span>
          </h1>

          <p style={{ maxWidth: '750px', margin: '0 auto 36px auto', color: '#9CA3AF', fontSize: '1.15rem', lineHeight: 1.6 }}>
            Designed specifically for Business Analysts, Retention Managers, and Customer Success teams across OTT platforms, SaaS, Cloud Services, and Digital Subscription Ecosystems.
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <button onClick={() => navigate('/dashboard')} className="btn btn-primary" style={{ padding: '14px 32px', fontSize: '1rem' }}>
              Launch Intelligence Dashboard <ArrowRight size={18} />
            </button>
            <button onClick={() => navigate('/prediction')} className="btn btn-secondary" style={{ padding: '14px 32px', fontSize: '1rem' }}>
              Run ML Prediction <Zap size={18} />
            </button>
          </div>
        </motion.div>
      </section>

      {/* Target Audiences Grid */}
      <section style={{ maxWidth: '1200px', margin: '80px auto', padding: '0 24px' }}>
        <h2 style={{ textAlign: 'center', fontSize: '2rem', fontWeight: 800, marginBottom: '40px' }}>Built For Enterprise Retention Teams</h2>

        <div className="grid-responsive" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px' }}>
          {[
            { icon: <BarChart2 size={24} color="#6366F1" />, title: 'Business Analysts', desc: 'Identify high-impact churn drivers, analyze contract distributions, and calculate projected revenue loss.' },
            { icon: <Users size={24} color="#10B981" />, title: 'Customer Success', desc: 'Monitor individual customer risk scores and receive tailored business recommendations for proactive outreach.' },
            { icon: <Zap size={24} color="#F59E0B" />, title: 'Retention Managers', desc: 'Execute targeted campaign incentives before subscription contract expiration.' },
            { icon: <ShieldCheck size={24} color="#EC4899" />, title: 'Company Admins', desc: 'Compare model diagnostic metrics (Random Forest vs Neural Net) and manage team permissions.' }
          ].map((card, i) => (
            <div key={i} className="glass-panel" style={{ padding: '28px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                {card.icon}
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '10px' }}>{card.title}</h3>
              <p style={{ fontSize: '0.9rem', color: '#9CA3AF', lineHeight: 1.5 }}>{card.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tech Stack Bar */}
      <section style={{ borderTop: '1px solid rgba(255,255,255,0.08)', padding: '40px 24px', textAlign: 'center', color: '#9CA3AF' }}>
        <p style={{ fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '20px' }}>
          Technology Stack Architecture
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '32px', flexWrap: 'wrap', fontSize: '0.95rem', fontWeight: 600 }}>
          <span>⚛️ React + TypeScript</span>
          <span>⚡ Vite + Tailwind CSS</span>
          <span>🚀 FastAPI (Python Backend)</span>
          <span>🌲 Random Forest & Neural Networks</span>
          <span>🍃 MongoDB Database</span>
        </div>
      </section>
    </div>
  );
};
