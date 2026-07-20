import React from 'react';
import { RiskLevel } from '../../types';
import { getRiskColor } from '../../utils/formatters';

interface RiskBadgeProps {
  level: RiskLevel;
}

export const RiskBadge: React.FC<RiskBadgeProps> = ({ level }) => {
  const styles = getRiskColor(level);

  return (
    <span style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px',
      padding: '4px 10px',
      borderRadius: '20px',
      fontSize: '0.78rem',
      fontWeight: 700,
      letterSpacing: '0.04em',
      background: styles.bg,
      color: styles.text,
      border: `1px solid ${styles.border}`
    }}>
      <span style={{
        width: '6px',
        height: '6px',
        borderRadius: '50%',
        backgroundColor: styles.text,
        boxShadow: `0 0 8px ${styles.text}`
      }}></span>
      {level} RISK
    </span>
  );
};
