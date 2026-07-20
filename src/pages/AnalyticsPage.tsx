import React, { useEffect, useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  PieChart as PieIcon, 
  Layers, 
  Activity, 
  ShieldCheck, 
  HelpCircle,
  FileSpreadsheet
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  Tooltip, 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';
import { Card, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { analyticsService } from '../services/api';
import { AnalyticsOverview } from '../types';

export const AnalyticsPage: React.FC = () => {
  const [data, setData] = useState<AnalyticsOverview | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    analyticsService.getAnalyticsOverview().then(res => {
      setData(res);
      setLoading(false);
    });
  }, []);

  const RISK_COLORS: Record<string, string> = {
    'Low Risk': '#10b981',
    'Medium Risk': '#f59e0b',
    'High Risk': '#f97316',
    'Critical Risk': '#ef4444'
  };

  return (
    <div className="space-y-8 p-4 lg:p-8">
      {/* Title Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Analytics & BI Intelligence
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Deep statistical diagnostics, model ROC AUC performance, confusion matrix benchmarks, and feature correlation heatmaps.
          </p>
        </div>
        <Button variant="outline" size="sm" icon={<FileSpreadsheet className="w-4 h-4" />}>
          Export Intelligence Brief
        </Button>
      </div>

      {/* Grid Row 1: ROC Curve & Confusion Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* ROC Curve Chart */}
        <Card glow="blue">
          <CardHeader
            title="Receiver Operating Characteristic (ROC Curve)"
            subtitle="Model sensitivity vs specificity (AUC = 0.948)"
            icon={<Activity className="w-5 h-5 text-brand-500" />}
          />
          <div className="h-72 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data?.rocCurveData || []}>
                <XAxis dataKey="fpr" stroke="#94a3b8" fontSize={11} label={{ value: 'False Positive Rate (1 - Specificity)', position: 'bottom', offset: 0, fill: '#94a3b8', fontSize: 10 }} />
                <YAxis stroke="#94a3b8" fontSize={11} label={{ value: 'True Positive Rate (Sensitivity)', angle: -90, position: 'insideLeft', fill: '#94a3b8', fontSize: 10 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(15, 23, 42, 0.9)',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '12px'
                  }}
                />
                <Line type="monotone" dataKey="tpr" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4, fill: '#3b82f6' }} name="Random Forest AUC (0.948)" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Confusion Matrix Grid */}
        <Card glow="purple">
          <CardHeader
            title="Confusion Matrix Performance"
            subtitle="True Positives, False Positives, True Negatives, False Negatives"
            icon={<Layers className="w-5 h-5 text-accent-purple" />}
          />
          <div className="p-4 grid grid-cols-2 gap-4 text-center mt-2">
            {/* True Positive */}
            <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800">
              <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-300 uppercase tracking-wider block">True Positive (TP)</span>
              <div className="text-3xl font-black text-emerald-600 dark:text-emerald-400 mt-1">
                {data?.confusionMatrix.actualPositive.predictedPositive}
              </div>
              <span className="text-[10px] text-slate-500 mt-1 block">Correctly Predicted Churn</span>
            </div>

            {/* False Negative */}
            <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800">
              <span className="text-[11px] font-bold text-amber-700 dark:text-amber-300 uppercase tracking-wider block">False Negative (FN)</span>
              <div className="text-3xl font-black text-amber-600 dark:text-amber-400 mt-1">
                {data?.confusionMatrix.actualPositive.predictedNegative}
              </div>
              <span className="text-[10px] text-slate-500 mt-1 block">Missed Churn Opportunity</span>
            </div>

            {/* False Positive */}
            <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800">
              <span className="text-[11px] font-bold text-rose-700 dark:text-rose-300 uppercase tracking-wider block">False Positive (FP)</span>
              <div className="text-3xl font-black text-rose-600 dark:text-rose-400 mt-1">
                {data?.confusionMatrix.actualNegative.predictedPositive}
              </div>
              <span className="text-[10px] text-slate-500 mt-1 block">False Alarm Interventions</span>
            </div>

            {/* True Negative */}
            <div className="p-4 rounded-2xl bg-brand-50 dark:bg-brand-950/40 border border-brand-200 dark:border-brand-800">
              <span className="text-[11px] font-bold text-brand-700 dark:text-brand-300 uppercase tracking-wider block">True Negative (TN)</span>
              <div className="text-3xl font-black text-brand-600 dark:text-brand-400 mt-1">
                {data?.confusionMatrix.actualNegative.predictedNegative}
              </div>
              <span className="text-[10px] text-slate-500 mt-1 block">Correctly Predicted Retained</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Grid Row 2: Customer Risk Distribution & Feature Correlation Heatmap */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Risk Level Distribution */}
        <Card>
          <CardHeader
            title="Customer Portfolio Risk Distribution"
            subtitle="Segmentation across 7,043 enterprise customers"
            icon={<PieIcon className="w-5 h-5 text-emerald-500" />}
          />
          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data?.riskDistribution || []}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={4}
                  dataKey="count"
                  nameKey="level"
                >
                  {data?.riskDistribution.map((entry) => (
                    <Cell key={entry.level} fill={RISK_COLORS[entry.level] || '#3b82f6'} />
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
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
            {data?.riskDistribution.map((r) => (
              <div key={r.level} className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700">
                <span className="font-bold block text-slate-900 dark:text-white">{r.level}</span>
                <span className="text-[11px] text-slate-500">{r.count} ({r.percentage}%)</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Correlation Heatmap Visualizer */}
        <Card>
          <CardHeader
            title="Feature Correlation Matrix"
            subtitle="Pearson correlation coefficient between attributes"
            icon={<BarChart3 className="w-5 h-5 text-brand-500" />}
          />
          <div className="space-y-3 pt-2 text-xs">
            {[
              { pair: 'Contract Month-to-Month ↔ Churn', val: '+0.41', type: 'high' },
              { pair: 'Tenure (Months) ↔ Total Charges', val: '+0.83', type: 'strong' },
              { pair: 'Fiber Optic Service ↔ Monthly Charges', val: '+0.78', type: 'strong' },
              { pair: 'Tech Support (Yes) ↔ Churn', val: '-0.28', type: 'neg' },
              { pair: 'Paperless Billing ↔ Electronic Check', val: '+0.32', type: 'mod' },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700">
                <span className="font-semibold text-slate-700 dark:text-slate-300">{item.pair}</span>
                <span className={`px-2.5 py-1 rounded-lg font-bold ${
                  item.val.startsWith('+') ? 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300' : 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                }`}>
                  {item.val}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};
