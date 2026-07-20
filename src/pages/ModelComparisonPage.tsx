import React, { useState } from 'react';
import { 
  Award, 
  CheckCircle2, 
  Clock, 
  Zap, 
  Layers, 
  TrendingUp, 
  Shield, 
  HelpCircle,
  BarChart2,
  BrainCircuit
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
  Cell 
} from 'recharts';
import { Card, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { mockModelComparisonList } from '../services/mockData';
import { ModelComparisonMetrics } from '../types';

export const ModelComparisonPage: React.FC = () => {
  const [models] = useState<ModelComparisonMetrics[]>(mockModelComparisonList);
  const [selectedModelId, setSelectedModelId] = useState<string>('M-01');

  const selectedModel = models.find(m => m.id === selectedModelId) || models[0];

  const accuracyData = models.map(m => ({
    name: m.name,
    Accuracy: m.accuracy,
    F1Score: m.f1Score,
    isBest: m.isBestModel
  }));

  return (
    <div className="space-y-8 p-4 lg:p-8">
      {/* Page Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-full bg-brand-500/10 text-brand-600 dark:text-brand-400 font-bold text-xs">
              Algorithm Benchmarking
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight mt-1">
            Machine Learning Model Comparison
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Comprehensive evaluation of accuracy, precision, recall, execution latency, advantages, and confusion matrices across 4 ML classifiers.
          </p>
        </div>
      </div>

      {/* Top Highlight Banner: Best Model */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-brand-600 via-indigo-600 to-accent-purple text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
        <div className="space-y-2 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold uppercase tracking-wider">
            <Award className="w-4 h-4 text-amber-300" /> Best Performing Algorithm
          </div>
          <h2 className="text-2xl font-black">Random Forest Classifier</h2>
          <p className="text-xs text-blue-100/90 max-w-2xl leading-relaxed">
            Random Forest is selected as the production default with <strong>94.8% test accuracy</strong> and a <strong>92.7% F1 score</strong>, providing optimal trade-offs between precision and inference speed (14ms).
          </p>
        </div>

        <div className="flex items-center gap-4 relative z-10 shrink-0">
          <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-center">
            <span className="text-[10px] text-blue-200 uppercase font-bold tracking-wider block">Accuracy</span>
            <span className="text-3xl font-black text-white">94.8%</span>
          </div>
          <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-center">
            <span className="text-[10px] text-blue-200 uppercase font-bold tracking-wider block">Status</span>
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-400/30 text-emerald-200 mt-1 block">Production</span>
          </div>
        </div>
      </div>

      {/* Model Benchmark Comparison Table */}
      <Card hoverEffect={false}>
        <CardHeader
          title="Machine Learning Performance Matrix"
          subtitle="Direct side-by-side metric comparison across all candidate algorithms"
          icon={<BarChart2 className="w-5 h-5 text-brand-500" />}
        />

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100/70 dark:bg-slate-800/50 text-slate-500 uppercase tracking-wider font-semibold border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="p-3.5">Model Algorithm</th>
                <th className="p-3.5">Accuracy</th>
                <th className="p-3.5">Precision</th>
                <th className="p-3.5">Recall</th>
                <th className="p-3.5">F1 Score</th>
                <th className="p-3.5">Training Time</th>
                <th className="p-3.5">Inference Time</th>
                <th className="p-3.5 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {models.map((m) => (
                <tr
                  key={m.id}
                  onClick={() => setSelectedModelId(m.id)}
                  className={`cursor-pointer transition-colors ${
                    m.id === selectedModelId ? 'bg-brand-50/80 dark:bg-brand-950/40 font-semibold' : 'hover:bg-slate-50/50 dark:hover:bg-slate-800/40'
                  }`}
                >
                  <td className="p-3.5 font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    {m.isBestModel && <Award className="w-4 h-4 text-amber-500 shrink-0" />}
                    <span>{m.name}</span>
                  </td>
                  <td className="p-3.5 font-bold text-brand-600 dark:text-brand-400">{m.accuracy}%</td>
                  <td className="p-3.5 text-slate-700 dark:text-slate-300">{m.precision}%</td>
                  <td className="p-3.5 text-slate-700 dark:text-slate-300">{m.recall}%</td>
                  <td className="p-3.5 font-bold text-slate-900 dark:text-white">{m.f1Score}%</td>
                  <td className="p-3.5 text-slate-500 font-mono">{m.trainingTimeMs} ms</td>
                  <td className="p-3.5 text-slate-500 font-mono">{m.predictionTimeMs} ms</td>
                  <td className="p-3.5 text-right">
                    <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                      m.isBestModel
                        ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                        : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                    }`}>
                      {m.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Accuracy Comparison Chart */}
      <Card>
        <CardHeader title="Accuracy & F1-Score Benchmark" subtitle="Visual comparison of overall performance metrics" />
        <div className="h-64 w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={accuracyData}>
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
              <YAxis stroke="#94a3b8" fontSize={11} domain={[80, 100]} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(15, 23, 42, 0.9)',
                  borderColor: '#334155',
                  borderRadius: '12px',
                  color: '#fff',
                  fontSize: '12px'
                }}
              />
              <Bar dataKey="Accuracy" fill="#3b82f6" radius={[6, 6, 0, 0]}>
                {accuracyData.map((entry, idx) => (
                  <Cell key={idx} fill={entry.isBest ? '#3b82f6' : '#64748b'} />
                ))}
              </Bar>
              <Bar dataKey="F1Score" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Deep-Dive Inspector for Selected Model */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Advantages & Disadvantages (6 cols) */}
        <div className="lg:col-span-6 space-y-6">
          <Card hoverEffect={false}>
            <CardHeader
              title={`Algorithm Analysis: ${selectedModel.name}`}
              subtitle="Pros, cons, and operational trade-offs"
              icon={<BrainCircuit className="w-5 h-5 text-accent-purple" />}
            />

            <div className="space-y-4 text-xs">
              <div>
                <h4 className="font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> Key Advantages
                </h4>
                <div className="space-y-1.5">
                  {selectedModel.advantages.map((adv, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-emerald-50/50 dark:bg-emerald-950/30 border border-emerald-100 dark:border-emerald-900/50 text-slate-800 dark:text-slate-200">
                      &bull; {adv}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-bold text-rose-600 dark:text-rose-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <HelpCircle className="w-4 h-4" /> Key Limitations & Trade-offs
                </h4>
                <div className="space-y-1.5">
                  {selectedModel.disadvantages.map((dis, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-rose-50/50 dark:bg-rose-950/30 border border-rose-100 dark:border-rose-900/50 text-slate-800 dark:text-slate-200">
                      &bull; {dis}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Right Side: ROC & Confusion Matrix for Selected Model (6 cols) */}
        <div className="lg:col-span-6 space-y-6">
          <Card hoverEffect={false}>
            <CardHeader title={`ROC Curve (${selectedModel.name})`} subtitle="True positive rate vs False positive rate" />
            <div className="h-56 w-full pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={selectedModel.rocData}>
                  <XAxis dataKey="fpr" stroke="#94a3b8" fontSize={10} />
                  <YAxis stroke="#94a3b8" fontSize={10} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(15, 23, 42, 0.9)',
                      borderColor: '#334155',
                      borderRadius: '12px',
                      color: '#fff',
                      fontSize: '12px'
                    }}
                  />
                  <Line type="monotone" dataKey="tpr" stroke="#6366f1" strokeWidth={3} dot={{ r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card hoverEffect={false}>
            <CardHeader title={`Confusion Matrix (${selectedModel.name})`} subtitle="Evaluation on test dataset" />
            <div className="grid grid-cols-2 gap-3 text-center text-xs">
              <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800">
                <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-300 block">True Positive</span>
                <span className="text-xl font-black text-emerald-600 dark:text-emerald-400">{selectedModel.confusionMatrix.tp}</span>
              </div>
              <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800">
                <span className="text-[10px] font-bold text-amber-700 dark:text-amber-300 block">False Negative</span>
                <span className="text-xl font-black text-amber-600 dark:text-amber-400">{selectedModel.confusionMatrix.fn}</span>
              </div>
              <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800">
                <span className="text-[10px] font-bold text-rose-700 dark:text-rose-300 block">False Positive</span>
                <span className="text-xl font-black text-rose-600 dark:text-rose-400">{selectedModel.confusionMatrix.fp}</span>
              </div>
              <div className="p-3 rounded-xl bg-brand-50 dark:bg-brand-950/40 border border-brand-200 dark:border-brand-800">
                <span className="text-[10px] font-bold text-brand-700 dark:text-brand-300 block">True Negative</span>
                <span className="text-xl font-black text-brand-600 dark:text-brand-400">{selectedModel.confusionMatrix.tn}</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
