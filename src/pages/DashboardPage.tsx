import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Users, 
  TrendingUp, 
  TrendingDown, 
  BrainCircuit, 
  DollarSign, 
  Award, 
  ArrowUpRight, 
  UploadCloud, 
  RefreshCw,
  Plus,
  AlertTriangle,
  Layers,
  BarChart2
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  PieChart, 
  Pie, 
  Cell, 
  BarChart, 
  Bar 
} from 'recharts';
import { Card, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { RiskBadge, StatusBadge } from '../components/ui/Badge';
import { analyticsService, customerService } from '../services/api';
import { AnalyticsOverview, Customer } from '../types';
import { SkeletonCard } from '../components/ui/Skeleton';

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const [data, setData] = useState<AnalyticsOverview | null>(null);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    const [analyticsRes, customersRes] = await Promise.all([
      analyticsService.getAnalyticsOverview(),
      customerService.getCustomers()
    ]);
    setData(analyticsRes);
    setCustomers(customersRes);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const COLORS = ['#3b82f6', '#6366f1', '#8b5cf6', '#ec4899'];

  return (
    <div className="space-y-8 p-4 lg:p-8">
      {/* Top Banner Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Customer Retention Analytics Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Real-time customer retention insights, churn risk analysis, predictive model performance, and business intelligence metrics.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" onClick={fetchData} icon={<RefreshCw className="w-4 h-4" />}>
            Refresh
          </Button>
          <Button variant="secondary" size="sm" onClick={() => navigate('/bulk-prediction')} icon={<UploadCloud className="w-4 h-4" />}>
            Bulk Upload
          </Button>
          <Button variant="gradient" size="sm" onClick={() => navigate('/prediction')} icon={<Plus className="w-4 h-4" />}>
            Predict Customer
          </Button>
        </div>
      </div>

      {/* 7 KPI Cards */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-4">
          {[...Array(7)].map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-4">
          <Card glow="blue">
            <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
              <span className="text-[10px] font-bold uppercase tracking-wider">Total Customers</span>
              <Users className="w-4 h-4 text-brand-500" />
            </div>
            <div className="text-2xl font-black text-slate-900 dark:text-white mt-2">
              {data?.totalCustomers.toLocaleString()}
            </div>
            <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 mt-1 flex items-center gap-0.5">
              <TrendingUp className="w-3 h-3" /> +4.2% this month
            </span>
          </Card>

          <Card glow="purple">
            <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
              <span className="text-[10px] font-bold uppercase tracking-wider">Retention Rate</span>
              <TrendingUp className="w-4 h-4 text-emerald-500" />
            </div>
            <div className="text-2xl font-black text-slate-900 dark:text-white mt-2">
              {data?.retentionRate}%
            </div>
            <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 mt-1 flex items-center gap-0.5">
              <TrendingUp className="w-3 h-3" /> +2.1% benchmark
            </span>
          </Card>

          <Card>
            <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
              <span className="text-[10px] font-bold uppercase tracking-wider">Churn Rate</span>
              <TrendingDown className="w-4 h-4 text-rose-500" />
            </div>
            <div className="text-2xl font-black text-slate-900 dark:text-white mt-2">
              {data?.churnRate}%
            </div>
            <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 mt-1 flex items-center gap-0.5">
              <TrendingDown className="w-3 h-3" /> -1.4% improvement
            </span>
          </Card>

          <Card glow="blue">
            <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
              <span className="text-[10px] font-bold uppercase tracking-wider">Predictions Today</span>
              <BrainCircuit className="w-4 h-4 text-accent-indigo" />
            </div>
            <div className="text-2xl font-black text-slate-900 dark:text-white mt-2">
              {data?.predictionsToday.toLocaleString()}
            </div>
            <span className="text-[11px] font-semibold text-slate-400 mt-1 block">
              Automated Inference
            </span>
          </Card>

          <Card glow="purple">
            <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
              <span className="text-[10px] font-bold uppercase tracking-wider">Revenue Saved</span>
              <DollarSign className="w-4 h-4 text-emerald-500" />
            </div>
            <div className="text-2xl font-black text-slate-900 dark:text-white mt-2">
              ${(data?.revenueSaved! / 1000).toFixed(1)}k
            </div>
            <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 mt-1 flex items-center gap-0.5">
              <TrendingUp className="w-3 h-3" /> +18.4% YTD
            </span>
          </Card>

          {/* Redesigned BEST MODEL Card */}
          <Card glow="blue">
            <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
              <span className="text-[10px] font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">BEST MODEL</span>
              <Award className="w-4 h-4 text-amber-500" />
            </div>
            <div className="text-base font-extrabold text-slate-900 dark:text-white mt-1.5 truncate">
              {data?.bestModelName || 'Random Forest'}
            </div>
            <div className="flex items-center justify-between mt-1">
              <span className="text-xs font-black text-brand-600 dark:text-brand-400">{data?.modelAccuracy}% Acc</span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                Production
              </span>
            </div>
          </Card>

          {/* NEW KPI CARD: High Risk Customers */}
          <Card glow="purple">
            <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
              <span className="text-[10px] font-bold uppercase tracking-wider text-rose-500">High Risk</span>
              <AlertTriangle className="w-4 h-4 text-amber-500" />
            </div>
            <div className="text-2xl font-black text-rose-600 dark:text-rose-400 mt-2">
              {data?.highRiskCustomersCount || 452}
            </div>
            <span className="text-[10px] font-semibold text-amber-600 dark:text-amber-400 mt-1 block truncate">
              Requires Immediate Action
            </span>
          </Card>
        </div>
      )}

      {/* Main Grid: Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Retention & Churn Trend (2 cols) */}
        <Card className="lg:col-span-2">
          <CardHeader
            title="Customer Retention & Monthly Churn Trend"
            subtitle="Historical customer volumes across previous 6 months"
          />
          <div className="h-72 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data?.monthlyTrends || []}>
                <defs>
                  <linearGradient id="retainedGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="churnedGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(15, 23, 42, 0.9)',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '12px'
                  }}
                />
                <Area type="monotone" dataKey="retained" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#retainedGrad)" name="Retained Customers" />
                <Area type="monotone" dataKey="churned" stroke="#ef4444" strokeWidth={3} fillOpacity={1} fill="url(#churnedGrad)" name="Churned Customers" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Customer Churn by Contract Type (1 col) */}
        <Card>
          <CardHeader
            title="Customer Churn by Contract Type"
            subtitle="Breakdown of customer subscriptions"
          />
          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data?.contractDistribution || []}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={85}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {data?.contractDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(15, 23, 42, 0.9)',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '12px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4 text-xs">
            {data?.contractDistribution.map((item, idx) => (
              <div key={item.name} className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[idx] }}></span>
                <span className="text-slate-600 dark:text-slate-400 font-medium">{item.name}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Additional Charts: Monthly Revenue Loss & Customer Tenure Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Revenue Loss Chart */}
        <Card>
          <CardHeader
            title="Monthly Revenue Loss ($)"
            subtitle="Financial impact of churned customer subscriptions"
          />
          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data?.monthlyTrends || []}>
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(15, 23, 42, 0.9)',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '12px'
                  }}
                />
                <Bar dataKey="revenueLoss" fill="#f43f5e" radius={[6, 6, 0, 0]} name="Revenue Loss ($)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Customer Tenure Distribution */}
        <Card>
          <CardHeader
            title="Customer Tenure Distribution"
            subtitle="Customer volume vs churn count across tenure brackets"
          />
          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data?.tenureDistribution || []}>
                <XAxis dataKey="range" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(15, 23, 42, 0.9)',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '12px'
                  }}
                />
                <Bar dataKey="count" fill="#3b82f6" radius={[6, 6, 0, 0]} name="Total Customers" />
                <Bar dataKey="churnCount" fill="#f97316" radius={[6, 6, 0, 0]} name="Churned" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Feature Importance & Payment Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader
            title="Top Churn Predictive Drivers"
            subtitle="SHAP weights & Machine Learning feature importance"
          />
          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart layout="vertical" data={data?.featureImportance || []}>
                <XAxis type="number" stroke="#94a3b8" fontSize={11} domain={[0, 0.4]} />
                <YAxis dataKey="feature" type="category" stroke="#94a3b8" fontSize={11} width={130} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(15, 23, 42, 0.9)',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '12px'
                  }}
                />
                <Bar dataKey="importance" fill="#6366f1" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <CardHeader
            title="Customer Churn by Payment Method"
            subtitle="Distribution of customer billing preferences"
          />
          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data?.paymentDistribution || []}>
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(15, 23, 42, 0.9)',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '12px'
                  }}
                />
                <Bar dataKey="value" fill="#8b5cf6" radius={[8, 8, 0, 0]} name="Customer Volume" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Recent Predictions Table */}
      <Card>
        <CardHeader
          title="Recent Customer Predictions"
          subtitle="Real-time evaluations processed by RetentionIQ engine"
          action={
            <Button variant="ghost" size="sm" onClick={() => navigate('/customers')} icon={<ArrowUpRight className="w-4 h-4" />}>
              View All Directory
            </Button>
          }
        />

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100/70 dark:bg-slate-800/50 text-slate-500 uppercase tracking-wider font-semibold border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="p-3.5">Customer</th>
                <th className="p-3.5">Contract</th>
                <th className="p-3.5">Tenure</th>
                <th className="p-3.5">Monthly Charges</th>
                <th className="p-3.5">Prediction</th>
                <th className="p-3.5">Risk Level</th>
                <th className="p-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {customers.slice(0, 5).map((cust) => (
                <tr key={cust.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40 transition-colors">
                  <td className="p-3.5">
                    <div className="flex items-center gap-3">
                      <img src={cust.avatar} alt="" className="w-8 h-8 rounded-full object-cover" />
                      <div>
                        <p className="font-bold text-slate-900 dark:text-white">{cust.name}</p>
                        <p className="text-[11px] text-slate-400">{cust.id} &bull; {cust.company}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-3.5 font-medium text-slate-700 dark:text-slate-300">{cust.inputs.contract}</td>
                  <td className="p-3.5 font-medium text-slate-700 dark:text-slate-300">{cust.inputs.tenure} mos</td>
                  <td className="p-3.5 font-bold text-slate-900 dark:text-white">${cust.inputs.monthlyCharges.toFixed(2)}</td>
                  <td className="p-3.5">
                    <StatusBadge status={cust.status} />
                  </td>
                  <td className="p-3.5">
                    {cust.lastPrediction && <RiskBadge level={cust.lastPrediction.riskLevel} />}
                  </td>
                  <td className="p-3.5 text-right">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => navigate('/prediction', { state: { customerInput: cust.inputs } })}
                    >
                      Evaluate
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
