import React, { useState } from 'react';
import { Search, X, User, BarChart2, AlertTriangle, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { datasetService } from '../../services/datasetService';

interface GlobalSearchProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GlobalSearch: React.FC<GlobalSearchProps> = ({ isOpen, onClose }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  if (!isOpen) return null;

  const dataset = datasetService.getDataset();
  const highRisk = dataset.filter(c => c.riskLevel === 'HIGH');
  const firstCustomer = dataset[0];

  const mockQuickLinks = [
    ...(firstCustomer ? [{
      title: `${firstCustomer.name} (${firstCustomer.id}) - ${firstCustomer.cancellationProbability}% Churn Risk`,
      type: firstCustomer.riskLevel === 'HIGH' ? 'High Risk Account' : 'Customer Account',
      path: `/customers/${firstCustomer.id}`,
      icon: <User size={16} color={firstCustomer.riskLevel === 'HIGH' ? '#EF4444' : '#3B82F6'} />
    }] : []),
    { title: 'Predict Subscription Cancellation Risk', type: 'Action', path: '/prediction', icon: <AlertTriangle size={16} color="#F59E0B" /> },
    { title: 'ML Model Diagnostic & Performance', type: 'Analytics', path: '/models', icon: <BarChart2 size={16} color="#6366F1" /> },
    { title: 'Executive Retention Audit Report', type: 'Report', path: '/reports', icon: <ArrowRight size={16} color="#10B981" /> }
  ];

  const handleSelect = (path: string) => {
    navigate(path);
    onClose();
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      zIndex: 9999,
      background: 'rgba(0,0,0,0.7)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'center',
      paddingTop: '100px'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '620px',
        background: 'rgba(17, 24, 39, 0.95)',
        border: '1px solid rgba(255, 255, 255, 0.15)',
        borderRadius: '16px',
        padding: '20px',
        boxShadow: '0 25px 50px -12px rgba(0,0,0,0.7)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', paddingBottom: '16px', borderBottom: '1px solid var(--border-color)' }}>
          <Search size={20} color="var(--text-muted)" />
          <input
            type="text"
            placeholder="Search customers, predictions, reports, or ML metrics..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            autoFocus
            style={{
              width: '100%',
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: '#FFFFFF',
              fontSize: '1.05rem'
            }}
          />
          <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>

        <div style={{ marginTop: '16px' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Quick Navigation
          </span>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '10px' }}>
            {mockQuickLinks.map((link, i) => (
              <div
                key={i}
                onClick={() => handleSelect(link.path)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 14px',
                  borderRadius: '10px',
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(99, 102, 241, 0.15)')}
                onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)')}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  {link.icon}
                  <span style={{ fontSize: '0.9rem', fontWeight: 600, color: '#F9FAFB' }}>{link.title}</span>
                </div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{link.type}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
