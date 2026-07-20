import React, { useEffect, useState } from 'react';
import { X, Bell, AlertTriangle, CheckCircle, Info, ArrowRight } from 'lucide-react';
import { notificationService } from '../../services/notificationService';
import { NotificationItem } from '../../types';
import { useNavigate } from 'react-router-dom';

interface NotificationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NotificationDrawer: React.FC<NotificationDrawerProps> = ({ isOpen, onClose }) => {
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      notificationService.getNotifications().then(setNotifications);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleNotificationClick = (item: NotificationItem) => {
    notificationService.markAsRead(item.id);
    if (item.customerId) {
      navigate(`/customers/${item.customerId}`);
    } else {
      navigate('/notifications');
    }
    onClose();
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      right: 0,
      width: '100vw',
      height: '100vh',
      zIndex: 9999,
      background: 'rgba(0,0,0,0.5)',
      display: 'flex',
      justifyContent: 'flex-end'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '420px',
        height: '100%',
        background: 'rgba(17, 24, 39, 0.98)',
        borderLeft: '1px solid var(--border-color)',
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '-10px 0 30px rgba(0,0,0,0.5)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '16px', borderBottom: '1px solid var(--border-color)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Bell size={20} color="#818CF8" />
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Notifications & Alerts</h3>
          </div>
          <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '16px 0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {notifications.map((n) => (
            <div
              key={n.id}
              onClick={() => handleNotificationClick(n)}
              style={{
                padding: '14px',
                borderRadius: '12px',
                background: n.isRead ? 'rgba(255, 255, 255, 0.02)' : 'rgba(99, 102, 241, 0.1)',
                border: `1px solid ${n.severity === 'high' ? 'rgba(239, 68, 68, 0.3)' : 'rgba(255, 255, 255, 0.08)'}`,
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                <span style={{
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  color: n.severity === 'high' ? '#FCA5A5' : '#818CF8'
                }}>
                  {n.category}
                </span>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{n.timestamp}</span>
              </div>
              <h4 style={{ fontSize: '0.9rem', fontWeight: 600, color: '#F9FAFB', marginBottom: '4px' }}>{n.title}</h4>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>{n.message}</p>
            </div>
          ))}
        </div>

        <button
          onClick={() => { navigate('/notifications'); onClose(); }}
          className="btn btn-secondary"
          style={{ width: '100%', marginTop: '12px' }}
        >
          View All Notifications <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
};
