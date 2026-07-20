import React, { useState } from 'react';
import { HelpCircle, FileText, MessageSquare, Send, Check } from 'lucide-react';
import { Toast } from '../../components/ui/Toast';

export const HelpPage: React.FC = () => {
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [feedback, setFeedback] = useState('');

  const faqs = [
    { q: 'How does the ML Cancellation Predictor calculate risk?', a: 'The model analyzes historical contract types, monthly pricing, support ticket counts, device usage hours, and payment methods to generate a probability score from 0% to 100%.' },
    { q: 'How do I connect the FastAPI backend?', a: 'All service modules in src/services/ are configured with Axios endpoints. Set VITE_API_URL=http://localhost:8000/api in your .env file to route requests directly to FastAPI.' },
    { q: 'What is the threshold for High-Risk accounts?', a: 'Accounts with a calculated cancellation probability of 70% or greater are flagged as HIGH RISK and trigger automated retention alerts.' }
  ];

  const handleSubmitFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    setToastMessage('Thank you for your feedback! Our engineering team has received your ticket.');
    setFeedback('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', maxWidth: '950px', margin: '0 auto' }}>
      {/* Header */}
      <div>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Documentation, Support & FAQs</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Comprehensive guides, system API documentation, and help channels</p>
      </div>

      {/* FAQs Section */}
      <div className="glass-panel" style={{ padding: '32px' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <HelpCircle size={20} color="#818CF8" /> Frequently Asked Questions
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {faqs.map((faq, i) => (
            <div key={i} style={{ padding: '16px', borderRadius: '12px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)' }}>
              <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#F9FAFB', marginBottom: '6px' }}>{faq.q}</h4>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>{faq.a}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Feedback Form */}
      <div className="glass-panel" style={{ padding: '32px' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <MessageSquare size={20} color="#10B981" /> Send Engineering Feedback
        </h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: '20px' }}>
          Have a feature request or issue with ML model inference? Submit a ticket directly to the platform team.
        </p>

        <form onSubmit={handleSubmitFeedback}>
          <div className="form-group">
            <textarea
              className="form-textarea"
              rows={4}
              placeholder="Describe your suggestion or issue in detail..."
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              required
            ></textarea>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '16px' }}>
            <button type="submit" className="btn btn-primary">
              <Send size={16} /> Submit Feedback
            </button>
          </div>
        </form>
      </div>

      {toastMessage && <Toast message={toastMessage} onClose={() => setToastMessage(null)} />}
    </div>
  );
};
