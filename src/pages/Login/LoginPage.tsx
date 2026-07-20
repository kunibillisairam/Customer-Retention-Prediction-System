import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Lock, Mail, UserCheck, Key, ArrowRight } from 'lucide-react';
import { AuthLayout } from '../../layouts/AuthLayout';

export const LoginPage: React.FC = () => {
  const [roleTab, setRoleTab] = useState<'employee' | 'admin'>('employee');
  const [email, setEmail] = useState('sairam@enterprise.io');
  const [password, setPassword] = useState('••••••••••••');
  const [rememberMe, setRememberMe] = useState(true);
  const [showForgotModal, setShowForgotModal] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('auth_token', 'demo_jwt_token_123');
    navigate('/dashboard');
  };

  return (
    <AuthLayout>
      <div style={{ maxWidth: '440px', margin: '0 auto', padding: '24px' }}>
        <div className="glass-panel" style={{ padding: '36px' }}>
          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: '28px' }}>
            <div style={{
              width: '52px',
              height: '52px',
              borderRadius: '16px',
              background: 'linear-gradient(135deg, #6366F1, #8B5CF6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 16px auto',
              boxShadow: '0 8px 20px rgba(99, 102, 241, 0.4)'
            }}>
              <ShieldCheck size={30} color="#FFF" />
            </div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>Internal Portal Access</h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px' }}>
              Subscription Cancellation Prediction System
            </p>
          </div>

          {/* Employee vs Admin Tabs */}
          <div style={{
            display: 'flex',
            background: 'rgba(0, 0, 0, 0.3)',
            padding: '4px',
            borderRadius: '10px',
            marginBottom: '24px',
            border: '1px solid var(--border-color)'
          }}>
            <button
              onClick={() => { setRoleTab('employee'); setEmail('sairam@enterprise.io'); }}
              style={{
                flex: 1,
                padding: '8px',
                borderRadius: '8px',
                border: 'none',
                background: roleTab === 'employee' ? 'var(--primary)' : 'transparent',
                color: '#FFF',
                fontWeight: 600,
                fontSize: '0.85rem',
                cursor: 'pointer'
              }}
            >
              Employee / Analyst
            </button>
            <button
              onClick={() => { setRoleTab('admin'); setEmail('admin@enterprise.io'); }}
              style={{
                flex: 1,
                padding: '8px',
                borderRadius: '8px',
                border: 'none',
                background: roleTab === 'admin' ? 'var(--primary)' : 'transparent',
                color: '#FFF',
                fontWeight: 600,
                fontSize: '0.85rem',
                cursor: 'pointer'
              }}
            >
              System Admin
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label className="form-label">Work Email</label>
              <div style={{ position: 'relative' }}>
                <Mail size={16} color="var(--text-muted)" style={{ position: 'absolute', top: '12px', left: '12px' }} />
                <input
                  type="email"
                  className="form-input"
                  style={{ width: '100%', paddingLeft: '38px' }}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div style={{ position: 'relative' }}>
                <Lock size={16} color="var(--text-muted)" style={{ position: 'absolute', top: '12px', left: '12px' }} />
                <input
                  type="password"
                  className="form-input"
                  style={{ width: '100%', paddingLeft: '38px' }}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', fontSize: '0.82rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', color: 'var(--text-muted)' }}>
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                Remember this device
              </label>
              <button
                type="button"
                onClick={() => setShowForgotModal(true)}
                style={{ background: 'transparent', border: 'none', color: '#818CF8', cursor: 'pointer', fontWeight: 600 }}
              >
                Forgot Password?
              </button>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '12px' }}>
              Sign In to Dashboard <ArrowRight size={16} />
            </button>
          </form>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {showForgotModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          background: 'rgba(0,0,0,0.7)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 999
        }}>
          <div className="glass-panel" style={{ padding: '28px', maxWidth: '400px', width: '100%' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '8px' }}>Reset Access Password</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
              Enter your enterprise work email to receive password reset instructions.
            </p>
            <input type="email" className="form-input" placeholder="name@company.com" style={{ width: '100%', marginBottom: '16px' }} />
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
              <button onClick={() => setShowForgotModal(false)} className="btn btn-secondary">Cancel</button>
              <button onClick={() => setShowForgotModal(false)} className="btn btn-primary">Send Reset Link</button>
            </div>
          </div>
        </div>
      )}
    </AuthLayout>
  );
};
