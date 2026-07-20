import React from 'react';
import { RiskLevel, CustomerStatus } from '../../types';

interface BadgeProps {
  children?: React.ReactNode;
  variant?: 'low' | 'medium' | 'high' | 'critical' | 'active' | 'churned' | 'info' | 'neutral';
  size?: 'sm' | 'md';
}

export const Badge: React.FC<BadgeProps> = ({ children, variant = 'neutral', size = 'md' }) => {
  const sizeStyles = {
    sm: 'px-2 py-0.5 text-[10px]',
    md: 'px-2.5 py-1 text-xs font-semibold'
  };

  const variants = {
    low: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/50',
    medium: 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-200 dark:border-amber-800/50',
    high: 'bg-orange-50 text-orange-700 dark:bg-orange-950/60 dark:text-orange-300 border border-orange-200 dark:border-orange-800/50',
    critical: 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300 border border-rose-200 dark:border-rose-800/50 animate-pulse',
    active: 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 border border-blue-200 dark:border-blue-800/50',
    churned: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border border-slate-200 dark:border-slate-700',
    info: 'bg-purple-50 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300 border border-purple-200 dark:border-purple-800/50',
    neutral: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
  };

  return (
    <span className={`inline-flex items-center gap-1 rounded-full ${sizeStyles[size]} ${variants[variant]}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
      {children}
    </span>
  );
};

export const RiskBadge: React.FC<{ level: RiskLevel }> = ({ level }) => {
  switch (level) {
    case 'Low Risk':
      return <Badge variant="low">{level}</Badge>;
    case 'Medium Risk':
      return <Badge variant="medium">{level}</Badge>;
    case 'High Risk':
      return <Badge variant="high">{level}</Badge>;
    case 'Critical Risk':
      return <Badge variant="critical">{level}</Badge>;
    default:
      return <Badge variant="neutral">{level}</Badge>;
  }
};

export const StatusBadge: React.FC<{ status: CustomerStatus }> = ({ status }) => {
  switch (status) {
    case 'Active':
      return <Badge variant="low">Active</Badge>;
    case 'At Risk':
      return <Badge variant="high">At Risk</Badge>;
    case 'Churned':
      return <Badge variant="critical">Churned</Badge>;
    case 'Retained':
      return <Badge variant="info">Retained</Badge>;
    default:
      return <Badge variant="neutral">{status}</Badge>;
  }
};
