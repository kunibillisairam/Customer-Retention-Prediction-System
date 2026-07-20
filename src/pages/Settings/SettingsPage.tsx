import React, { useState } from 'react';
import { User, Shield, Bell, Moon, Lock, Check } from 'lucide-react';
import { Toast } from '../../components/ui/Toast';

export const SettingsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'profile' | 'notifications' | 'security' | 'preferences'>('profile');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [name, setName] = useState('Sai Ram');
  const [email, setEmail] = useState('sairam@enterprise.io');
  const [role, setRole] = useState('Retention Manager');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setToastMessage('Settings successfully saved!');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', maxWidth: '900px', margin: '0 auto' }}>
      {/* Header */}
      <div>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Account & System Settings</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Manage team preferences, notification channels, security policies, and API thresholds</p>
      </div>

      {/* Tabs Bar */}
      <div className="glass-panel" style={{ padding: '8px', display: 'flex', gap: '8px' }}>
        {[
          { id: 'profile', label: 'User Profile', icon: <User size={16} /> },
          { id: 'notifications', label: 'Notification Feeds', icon: <Bell size={16} /> },
          { id: 'security', label: 'Security & Password', icon: <Lock size={16} /> },
          { id: 'preferences', label: 'App Preferences', icon: <Shield size={16} /> }
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id as any)}
            className={activeTab === t.id ? 'btn btn-primary' : 'btn btn-secondary'}
            style={{ flex: 1, padding: '10px' }}
          >
            {t.icon} {t.label}
          </button>
        ))}
      </div>

      {/* Form Content Panel */}
      <div className="glass-panel" style={{ padding: '36px' }}>
        <form onSubmit={handleSave}>
          {activeTab === 'profile' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>Profile Information</h3>

              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input type="text" className="form-input" value={name} onChange={(e) => setName(e.target.value)} />
              </div>

              <div className="form-group">
                <label className="form-label">Work Email</label>
                <input type="email" className="form-input" value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>

              <div className="form-group">
                <label className="form-label">Organizational Role</label>
                <select className="form-select" value={role} onChange={(e) => setRole(e.target.value)}>
                  <option value="Retention Manager">Retention Manager</option>
                  <option value="Business Analyst">Business Analyst</option>
                  <option value="CRM Specialist">CRM Specialist</option>
                  <option value="Company Admin">Company Admin</option>
                </select>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '10px' }}>Notification Alert Preferences</h3>

              {[
                { title: 'High Churn Risk Push Alerts', desc: 'Notify immediately when a customer cancellation probability exceeds 80%.' },
                { title: 'Weekly Churn Summary Emails', desc: 'Receive aggregated weekly PDF summary reports.' },
                { title: 'ML Model Retraining Alerts', desc: 'Receive system notifications when models complete monthly retraining.' }
              ].map((n, i) => (
                <label key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '14px', padding: '14px', borderRadius: '10px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)', cursor: 'pointer' }}>
                  <input type="checkbox" defaultChecked style={{ marginTop: '4px' }} />
                  <div>
                    <span style={{ fontSize: '0.95rem', fontWeight: 700, color: '#F9FAFB' }}>{n.title}</span>
                    <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '2px' }}>{n.desc}</p>
                  </div>
                </label>
              ))}
            </div>
          )}

          {activeTab === 'security' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>Password & Authentication</h3>

              <div className="form-group">
                <label className="form-label">Current Password</label>
                <input type="password" className="form-input" defaultValue="••••••••••••" />
              </div>

              <div className="form-group">
                <label className="form-label">New Password</label>
                <input type="password" className="form-input" placeholder="Enter new strong password" />
              </div>
            </div>
          )}

          {activeTab === 'preferences' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>FastAPI & System Thresholds</h3>

              <div className="form-group">
                <label className="form-label">FastAPI Backend API Base Endpoint</label>
                <input type="text" className="form-input" defaultValue="http://localhost:8000/api" />
              </div>

              <div className="form-group">
                <label className="form-label">High-Risk Trigger Threshold (%)</label>
                <input type="number" className="form-input" defaultValue={70} />
              </div>
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '32px', paddingTop: '20px', borderTop: '1px solid var(--border-color)' }}>
            <button type="submit" className="btn btn-primary">
              <Check size={16} /> Save Settings
            </button>
          </div>
        </form>
      </div>

      {toastMessage && <Toast message={toastMessage} onClose={() => setToastMessage(null)} />}
    </div>
  );
};
