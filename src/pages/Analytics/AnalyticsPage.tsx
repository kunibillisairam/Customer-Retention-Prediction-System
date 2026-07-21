import React, { useEffect, useState } from 'react';
import { BarChart3, PieChart as PieIcon, DollarSign, TrendingDown, Cpu, Layers } from 'lucide-react';
import { analyticsService } from '../../services/analyticsService';
import { AnalyticsData } from '../../types';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend, LineChart, Line 
} from 'recharts';
import { DatasetEmptyState } from '../../components/common/DatasetEmptyState';
import { DatasetUploadModal } from '../../components/common/DatasetUploadModal';

export const AnalyticsPage: React.FC = () => {
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [isUploadOpen, setIsUploadOpen] = useState(false);

  const loadData = () => {
    analyticsService.getAnalyticsData().then(setAnalytics);
  };

  useEffect(() => {
    loadData();
    const handleUpdate = () => loadData();
    window.addEventListener('dataset-updated', handleUpdate);
    return () => window.removeEventListener('dataset-updated', handleUpdate);
  }, []);

  const COLORS = ['#6366F1', '#10B981', '#F59E0B', '#EF4444', '#EC4899', '#8B5CF6'];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      {/* Header */}
      <div>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Business Churn & Feature Analytics</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Enterprise insights into subscription churn patterns, payment vulnerabilities, and ML feature weights</p>
      </div>

      {(!analytics || analytics.cancellationByContract.length === 0) ? (
        <DatasetEmptyState onOpenUpload={() => setIsUploadOpen(true)} />
      ) : (
        <>
          {/* Feature Importance Weights Bar */}
      <div className="glass-panel" style={{ padding: '28px' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
          <Cpu size={20} color="#818CF8" /> Machine Learning Feature Importance Weights
        </h3>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '20px' }}>
          Relative impact percentage of each customer attribute in predicting subscription cancellation (Random Forest Classifier)
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {(analytics?.featureImportance || []).map((f, i) => (
            <div key={i}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', fontWeight: 600, marginBottom: '4px' }}>
                <span>{f.feature}</span>
                <span style={{ color: '#818CF8' }}>{f.importancePct}%</span>
              </div>
              <div style={{ height: '8px', width: '100%', background: 'rgba(255,255,255,0.06)', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${f.importancePct}%`, background: COLORS[i % COLORS.length], borderRadius: '4px' }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Grid: Contract & Payment Method Charts */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', gap: '24px' }}>
        {/* Cancellation by Payment Method */}
        <div className="glass-panel" style={{ padding: '24px' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '4px' }}>Cancellation by Payment Method</h3>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '20px' }}>Electronic Check vs Auto-pay Credit Card & Bank Transfer</p>

          <div style={{ width: '100%', height: '280px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics?.cancellationByPaymentMethod || []}>
                <XAxis dataKey="method" stroke="var(--text-muted)" fontSize={11} />
                <YAxis stroke="var(--text-muted)" fontSize={12} />
                <Tooltip contentStyle={{ background: '#111827', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }} />
                <Legend />
                <Bar dataKey="cancelled" fill="#EF4444" name="Cancelled" radius={[6, 6, 0, 0]} />
                <Bar dataKey="retained" fill="#10B981" name="Retained" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Churn Risk Rate by Subscription Plan */}
        <div className="glass-panel" style={{ padding: '24px' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '4px' }}>Churn Risk Rate by Subscription Plan</h3>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '20px' }}>Risk percentage across Basic, Standard, Premium, and Enterprise tiers</p>

          <div style={{ width: '100%', height: '280px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={analytics?.cancellationByPlan || []}
                  dataKey="count"
                  nameKey="plan"
                  cx="50%"
                  cy="50%"
                  outerRadius={90}
                  label={({ plan, riskRate }) => `${plan} (${riskRate}% Risk)`}
                >
                  {(analytics?.cancellationByPlan || []).map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: '#111827', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
        </>
      )}

      <DatasetUploadModal isOpen={isUploadOpen} onClose={() => setIsUploadOpen(false)} />
    </div>
  );
};
