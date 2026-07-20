import React from 'react';
import { motion } from 'framer-motion';

interface GaugeChartProps {
  score: number; // 0 to 100
  title?: string;
  subtitle?: string;
  size?: number;
}

export const GaugeChart: React.FC<GaugeChartProps> = ({
  score,
  title = "Churn Probability",
  subtitle = "AI Confidence Score: 94%",
  size = 220
}) => {
  const strokeWidth = 18;
  const radius = (size - strokeWidth) / 2;
  const circumference = Math.PI * radius; // Semi-circle arc
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const getGaugeColor = (val: number) => {
    if (val >= 75) return '#ef4444'; // Red (Critical)
    if (val >= 50) return '#f97316'; // Orange (High Risk)
    if (val >= 25) return '#f59e0b'; // Amber (Medium Risk)
    return '#10b981'; // Green (Low Risk)
  };

  const currentColor = getGaugeColor(score);

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <div className="relative flex items-center justify-center" style={{ width: size, height: size / 1.7 }}>
        <svg width={size} height={size / 2 + strokeWidth} className="overflow-visible">
          <defs>
            <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="35%" stopColor="#f59e0b" />
              <stop offset="70%" stopColor="#f97316" />
              <stop offset="100%" stopColor="#ef4444" />
            </linearGradient>
          </defs>
          
          {/* Background Arc */}
          <path
            d={`M ${strokeWidth / 2} ${size / 2} A ${radius} ${radius} 0 0 1 ${size - strokeWidth / 2} ${size / 2}`}
            fill="none"
            stroke="rgba(226, 232, 240, 0.4)"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />

          {/* Animated Value Arc */}
          <motion.path
            d={`M ${strokeWidth / 2} ${size / 2} A ${radius} ${radius} 0 0 1 ${size - strokeWidth / 2} ${size / 2}`}
            fill="none"
            stroke={currentColor}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            strokeLinecap="round"
          />
        </svg>

        {/* Center Text Display */}
        <div className="absolute bottom-1 flex flex-col items-center text-center">
          <motion.span
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="text-4xl font-extrabold tracking-tight"
            style={{ color: currentColor }}
          >
            {score.toFixed(1)}%
          </motion.span>
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mt-0.5">
            {title}
          </span>
        </div>
      </div>

      {subtitle && (
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 font-medium">
          {subtitle}
        </p>
      )}
    </div>
  );
};
