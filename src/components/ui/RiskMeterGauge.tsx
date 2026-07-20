import React from 'react';
import { motion } from 'framer-motion';

interface RiskMeterGaugeProps {
  probabilityPct: number; // 0 to 100
  confidenceScore?: number;
}

export const RiskMeterGauge: React.FC<RiskMeterGaugeProps> = ({ probabilityPct, confidenceScore = 91.5 }) => {
  // Angle range: -90deg (0%) to +90deg (100%)
  const angle = -90 + (probabilityPct / 100) * 180;

  let gaugeColor = '#10B981'; // Green
  if (probabilityPct >= 70) gaugeColor = '#EF4444'; // Red
  else if (probabilityPct >= 40) gaugeColor = '#F59E0B'; // Yellow

  return (
    <div style={{ textAlign: 'center', position: 'relative', padding: '20px 0' }}>
      <svg width="220" height="120" viewBox="0 0 220 120" style={{ margin: '0 auto', overflow: 'visible' }}>
        {/* Background Arc */}
        <path
          d="M 20 110 A 90 90 0 0 1 200 110"
          fill="none"
          stroke="rgba(255, 255, 255, 0.1)"
          strokeWidth="18"
          strokeLinecap="round"
        />

        {/* Gradient Filled Arc */}
        <defs>
          <linearGradient id="gaugeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#10B981" />
            <stop offset="50%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#EF4444" />
          </linearGradient>
        </defs>

        <path
          d="M 20 110 A 90 90 0 0 1 200 110"
          fill="none"
          stroke="url(#gaugeGrad)"
          strokeWidth="18"
          strokeDasharray="283"
          strokeDashoffset={283 - (283 * probabilityPct) / 100}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 1s ease-out' }}
        />

        {/* Needle */}
        <g transform={`rotate(${angle}, 110, 110)`} style={{ transition: 'transform 1s cubic-bezier(0.4, 0, 0.2, 1)' }}>
          <line x1="110" y1="110" x2="110" y2="30" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
          <circle cx="110" cy="110" r="8" fill={gaugeColor} stroke="#FFFFFF" strokeWidth="2" />
        </g>
      </svg>

      <div style={{ marginTop: '-20px' }}>
        <span style={{ fontSize: '2.5rem', fontWeight: 800, color: gaugeColor }}>
          {probabilityPct.toFixed(1)}%
        </span>
        <p style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>
          Cancellation Risk Probability
        </p>
        <span style={{
          display: 'inline-block',
          marginTop: '6px',
          fontSize: '0.78rem',
          padding: '2px 10px',
          borderRadius: '12px',
          background: 'rgba(255, 255, 255, 0.06)',
          border: '1px solid var(--border-color)',
          color: '#818CF8'
        }}>
          ML Model Confidence: {confidenceScore}%
        </span>
      </div>
    </div>
  );
};
