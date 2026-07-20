import React, { useEffect, useState } from 'react';
import { Bell, AlertTriangle, CheckCircle, Info, Filter, ArrowRight } from 'lucide-react';
import { notificationService } from '../../services/notificationService';
import { NotificationItem } from '../../types';
import { useNavigate } from 'react-router-dom';

export const NotificationsPage: React.FC = () => {
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [filter, setFilter] = useState('All');
  const navigate = useNavigate();

  useEffect(() => {
    notificationService.getNotifications().then(setNotifications);
  }, []);

  const filtered = filter === 'All' ? notifications : notifications.filter(n => n.category === filter);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      {/* Header */}
      <div>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Notification & Alert Feeds</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>High-risk churn alerts, retention campaign dispatches, and ML model status notifications</p>
      </div>

      {/* Category Filter */}
      <div className="glass-panel" style={{ padding: '16px 24px', display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
        <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Filter size={16} /> Filter Category:
        </span>
        {['All', 'High Risk Alert', 'Retention Campaign', 'System Notification'].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={filter === cat ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm'}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Notifications Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {filtered.map((n) => (
          <div
            key={n.id}
            className="glass-panel"
            style={{
              padding: '24px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderLeft: `4px solid ${n.severity === 'high' ? '#EF4444' : '#6366F1'}`
            }}
          >
            <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
              <div style={{
                width: '42px',
                height: '42px',
                borderRadius: '12px',
                background: n.severity === 'high' ? 'rgba(239, 68, 68, 0.15)' : 'rgba(99, 102, 241, 0.15)',
                color: n.severity === 'high' ? '#FCA5A5' : '#818CF8',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                {n.severity === 'high' ? <AlertTriangle size={20} /> : <Bell size={20} />}
              </div>

              <div>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '4px' }}>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>{n.title}</h3>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, padding: '2px 8px', borderRadius: '4px', background: 'rgba(255,255,255,0.06)' }}>
                    {n.category}
                  </span>
                </div>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{n.message}</p>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '8px', display: 'block' }}>{n.timestamp}</span>
              </div>
            </div>

            {n.customerId && (
              <button onClick={() => navigate(`/customers/${n.customerId}`)} className="btn btn-secondary btn-sm">
                View Account <ArrowRight size={14} />
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
