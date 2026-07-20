import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface KpiCardProps {
  title: string;
  value: string | number;
  subtext?: string;
  trendPct?: number;
  icon: React.ReactNode;
  iconBgColor?: string;
}

export const KpiCard: React.FC<KpiCardProps> = ({
  title,
  value,
  subtext,
  trendPct,
  icon,
  iconBgColor = 'linear-gradient(135deg, #6366F1, #8B5CF6)'
}) => {
  const isPositive = (trendPct ?? 0) >= 0;

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="glass-panel"
      style={{ padding: '22px', position: 'relative', overflow: 'hidden' }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '14px' }}>
        <div>
          <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>{title}</span>
          <h3 style={{ fontSize: '1.75rem', fontWeight: 800, marginTop: '4px', letterSpacing: '-0.02em' }}>{value}</h3>
        </div>

        <div style={{
          width: '44px',
          height: '44px',
          borderRadius: '12px',
          background: iconBgColor,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#FFFFFF',
          boxShadow: '0 6px 16px rgba(0,0,0,0.2)'
        }}>
          {icon}
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.82rem' }}>
        {subtext && <span style={{ color: 'var(--text-muted)' }}>{subtext}</span>}
        {trendPct !== undefined && (
          <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px',
            fontWeight: 700,
            color: isPositive ? '#10B981' : '#EF4444',
            background: isPositive ? 'rgba(16, 185, 129, 0.12)' : 'rgba(239, 68, 68, 0.12)',
            padding: '2px 8px',
            borderRadius: '6px'
          }}>
            {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
            {isPositive ? `+${trendPct}%` : `${trendPct}%`}
          </span>
        )}
      </div>
    </motion.div>
  );
};
