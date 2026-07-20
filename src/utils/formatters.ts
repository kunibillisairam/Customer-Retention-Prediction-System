export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(amount);
};

export const formatNumber = (num: number): string => {
  return new Intl.NumberFormat('en-US').format(num);
};

export const formatPct = (value: number): string => {
  return `${value.toFixed(1)}%`;
};

export const getRiskColor = (risk: 'HIGH' | 'MEDIUM' | 'LOW'): { bg: string; text: string; border: string } => {
  switch (risk) {
    case 'HIGH':
      return { bg: 'rgba(239, 68, 68, 0.15)', text: '#FCA5A5', border: 'rgba(239, 68, 68, 0.4)' };
    case 'MEDIUM':
      return { bg: 'rgba(245, 158, 11, 0.15)', text: '#FDE047', border: 'rgba(245, 158, 11, 0.4)' };
    case 'LOW':
    default:
      return { bg: 'rgba(16, 185, 129, 0.15)', text: '#6EE7B7', border: 'rgba(16, 185, 129, 0.4)' };
  }
};
