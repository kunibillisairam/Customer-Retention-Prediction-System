import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Users, 
  UserCheck, 
  AlertTriangle, 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  Zap, 
  UserPlus, 
  FileText, 
  BarChart2, 
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { KpiCard } from '../../components/ui/KpiCard';
import { RiskBadge } from '../../components/ui/RiskBadge';
import { analyticsService } from '../../services/analyticsService';
import { customerService } from '../../services/customerService';
import { predictionService } from '../../services/predictionService';
import { DashboardKPIs, AnalyticsData, Customer, PredictionResult } from '../../types';
import { formatCurrency, formatNumber, formatPct } from '../../utils/formatters';
import { 
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, BarChart, Bar, Legend 
} from 'recharts';
import { DatasetEmptyState } from '../../components/common/DatasetEmptyState';
import { DatasetUploadModal } from '../../components/common/DatasetUploadModal';

export const DashboardPage: React.FC = () => {
  const [kpis, setKpis] = useState<DashboardKPIs | null>(null);
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [recentCustomers, setRecentCustomers] = useState<Customer[]>([]);
  const [recentPredictions, setRecentPredictions] = useState<PredictionResult[]>([]);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const navigate = useNavigate();

  const loadData = () => {
    analyticsService.getDashboardKPIs().then(setKpis);
    analyticsService.getAnalyticsData().then(setAnalytics);
    customerService.getCustomers().then(c => setRecentCustomers(c.slice(0, 5)));
    predictionService.getRecentPredictions().then(p => setRecentPredictions(p.slice(0, 5)));
  };

  useEffect(() => {
    loadData();
    const handleUpdate = () => loadData();
    window.addEventListener('dataset-updated', handleUpdate);
    return () => window.removeEventListener('dataset-updated', handleUpdate);
  }, []);

  const COLORS = ['#6366F1', '#10B981', '#F59E0B', '#EF4444'];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      {/* Header Banner */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800, letterSpacing: '-0.02em' }}>Enterprise Churn & Retention Overview</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Real-time machine learning predictions and customer analytics</p>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <button onClick={() => navigate('/customers/add')} className="btn btn-secondary">
            <UserPlus size={16} /> Add Customer
          </button>
          <button onClick={() => navigate('/prediction')} className="btn btn-primary">
            <Zap size={16} /> Run ML Prediction
          </button>
        </div>
      </div>

      {(!kpis || kpis.totalCustomers === 0) ? (
        <DatasetEmptyState onOpenUpload={() => setIsUploadOpen(true)} />
      ) : (
        <>
          {/* 6 Core Business KPI Cards */}
      <div className="grid-responsive" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
        <KpiCard
          title="Total Customers"
          value={formatNumber(kpis?.totalCustomers || 12480)}
          subtext="Tracked Accounts"
          trendPct={3.2}
          icon={<Users size={22} />}
          iconBgColor="linear-gradient(135deg, #6366F1, #8B5CF6)"
        />
        <KpiCard
          title="Active Subscribers"
          value={formatNumber(kpis?.activeSubscribers || 10850)}
          subtext="Healthy Accounts"
          trendPct={4.1}
          icon={<UserCheck size={22} />}
          iconBgColor="linear-gradient(135deg, #10B981, #059669)"
        />
        <KpiCard
          title="High Risk Customers"
          value={formatNumber(kpis?.highRiskCustomers || 1240)}
          subtext="Requires Outreach"
          trendPct={-2.3}
          icon={<AlertTriangle size={22} />}
          iconBgColor="linear-gradient(135deg, #EF4444, #DC2626)"
        />
        <KpiCard
          title="Monthly Revenue"
          value={formatCurrency(kpis?.monthlyRevenue || 1485000)}
          subtext="ARR Base"
          trendPct={4.8}
          icon={<DollarSign size={22} />}
          iconBgColor="linear-gradient(135deg, #3B82F6, #1D4ED8)"
        />
        <KpiCard
          title="Retention Rate"
          value={formatPct(kpis?.retentionRate || 86.9)}
          subtext="Target: 88%"
          trendPct={1.2}
          icon={<TrendingUp size={22} />}
          iconBgColor="linear-gradient(135deg, #A855F7, #7E22CE)"
        />
        <KpiCard
          title="Cancellation Rate"
          value={formatPct(kpis?.cancellationRate || 13.1)}
          subtext="Monthly Churn"
          trendPct={-0.8}
          icon={<TrendingDown size={22} />}
          iconBgColor="linear-gradient(135deg, #EC4899, #BE185D)"
        />
      </div>

      {/* Main Charts Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', gap: '24px' }}>
        {/* Revenue & Churn Loss Trend Chart */}
        <div className="glass-panel" style={{ padding: '24px' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '4px' }}>Monthly Revenue vs Estimated Churn Loss</h3>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '20px' }}>Historical revenue vs risk-preventable cancellation loss</p>

          <div style={{ width: '100%', height: '280px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={analytics?.revenueLossByMonth || []}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366F1" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#6366F1" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorLoss" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#EF4444" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#EF4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" stroke="var(--text-muted)" fontSize={12} />
                <YAxis stroke="var(--text-muted)" fontSize={12} tickFormatter={(v) => `$${v / 1000}k`} />
                <Tooltip contentStyle={{ background: '#111827', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }} />
                <Area type="monotone" dataKey="retainedRevenue" stroke="#6366F1" fillOpacity={1} fill="url(#colorRevenue)" name="Retained Revenue" />
                <Area type="monotone" dataKey="estimatedLoss" stroke="#EF4444" fillOpacity={1} fill="url(#colorLoss)" name="Estimated Churn Loss" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Contract Type Churn Distribution */}
        <div className="glass-panel" style={{ padding: '24px' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '4px' }}>Cancellation Rate by Contract Type</h3>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '20px' }}>Comparing Month-to-Month vs 1-Year & 2-Year contracts</p>

          <div style={{ width: '100%', height: '280px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics?.cancellationByContract || []}>
                <XAxis dataKey="contract" stroke="var(--text-muted)" fontSize={12} />
                <YAxis stroke="var(--text-muted)" fontSize={12} />
                <Tooltip contentStyle={{ background: '#111827', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }} />
                <Legend />
                <Bar dataKey="cancelled" fill="#EF4444" name="Cancelled / At Risk" radius={[6, 6, 0, 0]} />
                <Bar dataKey="retained" fill="#10B981" name="Retained Accounts" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Tables Row: Recent High-Risk Predictions & Recent Customers */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', gap: '24px' }}>
        {/* Recent ML Predictions */}
        <div className="glass-panel" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Zap size={18} color="#F59E0B" /> Recent ML Risk Predictions
            </h3>
            <button onClick={() => navigate('/prediction')} className="btn btn-secondary btn-sm">
              Run New <ArrowRight size={12} />
            </button>
          </div>

          <div className="custom-table-container">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Risk Level</th>
                  <th>Probability</th>
                  <th>Recommendation</th>
                </tr>
              </thead>
              <tbody>
                {recentPredictions.map((p) => (
                  <tr key={p.id} onClick={() => navigate(`/customers/${p.customerId}`)} style={{ cursor: 'pointer' }}>
                    <td style={{ fontWeight: 600 }}>{p.customerName}</td>
                    <td><RiskBadge level={p.riskLevel} /></td>
                    <td style={{ fontWeight: 700, color: p.cancellationProbability >= 70 ? '#EF4444' : '#10B981' }}>
                      {p.cancellationProbability}%
                    </td>
                    <td style={{ fontSize: '0.8rem', color: 'var(--text-muted)', maxWidth: '200px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {p.businessRecommendation}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Customers */}
        <div className="glass-panel" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Users size={18} color="#6366F1" /> Recent Customer Accounts
            </h3>
            <button onClick={() => navigate('/customers')} className="btn btn-secondary btn-sm">
              View All <ArrowRight size={12} />
            </button>
          </div>

          <div className="custom-table-container">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Plan</th>
                  <th>Monthly</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentCustomers.map((c) => (
                  <tr key={c.id} onClick={() => navigate(`/customers/${c.id}`)} style={{ cursor: 'pointer' }}>
                    <td style={{ fontFamily: 'monospace', color: '#818CF8' }}>{c.id}</td>
                    <td style={{ fontWeight: 600 }}>{c.name}</td>
                    <td>{c.subscriptionPlan}</td>
                    <td style={{ fontWeight: 600 }}>${c.monthlyCharges}</td>
                    <td><RiskBadge level={c.riskLevel} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
        </>
      )}

      <DatasetUploadModal isOpen={isUploadOpen} onClose={() => setIsUploadOpen(false)} />
    </div>
  );
};
