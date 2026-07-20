import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { BrainCircuit, RefreshCw, CheckCircle2, AlertTriangle, Lightbulb, ShieldAlert, Sparkles, ChevronRight } from 'lucide-react';
import { Card, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { RiskBadge } from '../components/ui/Badge';
import { GaugeChart } from '../components/ui/GaugeChart';
import { CustomerInput, PredictionResult } from '../types';
import { predictionService } from '../services/api';

const defaultFormInput: CustomerInput = {
  gender: 'Female',
  seniorCitizen: 'No',
  partner: 'No',
  dependents: 'No',
  tenure: 6,
  phoneService: 'Yes',
  multipleLines: 'No',
  internetService: 'Fiber optic',
  onlineSecurity: 'No',
  onlineBackup: 'No',
  deviceProtection: 'No',
  techSupport: 'No',
  streamingTV: 'Yes',
  streamingMovies: 'Yes',
  contract: 'Month-to-month',
  paperlessBilling: 'Yes',
  paymentMethod: 'Electronic check',
  monthlyCharges: 95.50,
  totalCharges: 573.00,
};

export const PredictionPage: React.FC = () => {
  const location = useLocation();
  const initialData = location.state?.customerInput || defaultFormInput;

  const [formData, setFormData] = useState<CustomerInput>(initialData);
  const [selectedModel, setSelectedModel] = useState<string>('Random Forest');
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handlePredict = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    const pred = await predictionService.predictSingle(formData, selectedModel);
    setResult(pred);
    setIsLoading(false);
  };

  const handleReset = () => {
    setFormData(defaultFormInput);
    setResult(null);
  };

  const updateTenure = (val: number) => {
    const monthly = formData.monthlyCharges || 0;
    setFormData(prev => ({
      ...prev,
      tenure: val,
      totalCharges: Math.round(val * monthly * 100) / 100
    }));
  };

  const updateMonthly = (val: number) => {
    const tenure = formData.tenure || 0;
    setFormData(prev => ({
      ...prev,
      monthlyCharges: val,
      totalCharges: Math.round(tenure * val * 100) / 100
    }));
  };

  return (
    <div className="space-y-8 p-4 lg:p-8">
      {/* Top Title Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-full bg-brand-500/10 text-brand-600 dark:text-brand-400 font-bold text-xs">
              RetentionIQ Predictive Inference
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight mt-1">
            Customer Churn Risk Prediction Engine
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Input customer demographics, service packages, and contract terms to generate instant Machine Learning inference.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <select
            value={selectedModel}
            onChange={(e) => setSelectedModel(e.target.value)}
            className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
          >
            <option value="Random Forest">Random Forest Classifier (94.8%)</option>
            <option value="Neural Network">Neural Network Deep Model (95.2%)</option>
            <option value="Decision Tree">Decision Tree Classifier (91.4%)</option>
            <option value="Logistic Regression">Logistic Regression (89.6%)</option>
          </select>

          <Button variant="outline" size="sm" onClick={handleReset} icon={<RefreshCw className="w-4 h-4" />}>
            Reset Form
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Form Panel (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <form onSubmit={handlePredict}>
            <Card hoverEffect={false}>
              <CardHeader
                title="Customer Information Form"
                subtitle="19 required feature parameters for ML scoring"
                icon={<BrainCircuit className="w-5 h-5 text-brand-500" />}
              />

              {/* Section 1: Demographics */}
              <div className="space-y-4">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-brand-600 dark:text-brand-400">
                  1. Demographics & Account Overview
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">Gender</label>
                    <select
                      value={formData.gender}
                      onChange={(e) => setFormData({ ...formData, gender: e.target.value as any })}
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-medium text-slate-900 dark:text-white"
                    >
                      <option value="Female">Female</option>
                      <option value="Male">Male</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">Senior Citizen</label>
                    <select
                      value={formData.seniorCitizen}
                      onChange={(e) => setFormData({ ...formData, seniorCitizen: e.target.value as any })}
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-medium text-slate-900 dark:text-white"
                    >
                      <option value="No">No</option>
                      <option value="Yes">Yes</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">Partner</label>
                    <select
                      value={formData.partner}
                      onChange={(e) => setFormData({ ...formData, partner: e.target.value as any })}
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-medium text-slate-900 dark:text-white"
                    >
                      <option value="No">No</option>
                      <option value="Yes">Yes</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">Dependents</label>
                    <select
                      value={formData.dependents}
                      onChange={(e) => setFormData({ ...formData, dependents: e.target.value as any })}
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-medium text-slate-900 dark:text-white"
                    >
                      <option value="No">No</option>
                      <option value="Yes">Yes</option>
                    </select>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    <span>Tenure (Months)</span>
                    <span className="font-bold text-brand-600 dark:text-brand-400">{formData.tenure} months</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="72"
                    value={formData.tenure}
                    onChange={(e) => updateTenure(parseInt(e.target.value))}
                    className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-brand-600"
                  />
                </div>
              </div>

              {/* Section 2: Services & Subscriptions */}
              <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800 mt-4">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-brand-600 dark:text-brand-400">
                  2. Internet & Phone Services
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">Internet Service</label>
                    <select
                      value={formData.internetService}
                      onChange={(e) => setFormData({ ...formData, internetService: e.target.value as any })}
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-medium text-slate-900 dark:text-white"
                    >
                      <option value="Fiber optic">Fiber optic</option>
                      <option value="DSL">DSL</option>
                      <option value="No">No Internet</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">Phone Service</label>
                    <select
                      value={formData.phoneService}
                      onChange={(e) => setFormData({ ...formData, phoneService: e.target.value as any })}
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-medium text-slate-900 dark:text-white"
                    >
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">Multiple Lines</label>
                    <select
                      value={formData.multipleLines}
                      onChange={(e) => setFormData({ ...formData, multipleLines: e.target.value as any })}
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-medium text-slate-900 dark:text-white"
                    >
                      <option value="No">No</option>
                      <option value="Yes">Yes</option>
                      <option value="No phone service">No Phone Service</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">Online Security</label>
                    <select
                      value={formData.onlineSecurity}
                      onChange={(e) => setFormData({ ...formData, onlineSecurity: e.target.value as any })}
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-medium text-slate-900 dark:text-white"
                    >
                      <option value="No">No</option>
                      <option value="Yes">Yes</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">Tech Support</label>
                    <select
                      value={formData.techSupport}
                      onChange={(e) => setFormData({ ...formData, techSupport: e.target.value as any })}
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-medium text-slate-900 dark:text-white"
                    >
                      <option value="No">No</option>
                      <option value="Yes">Yes</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">Online Backup</label>
                    <select
                      value={formData.onlineBackup}
                      onChange={(e) => setFormData({ ...formData, onlineBackup: e.target.value as any })}
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-medium text-slate-900 dark:text-white"
                    >
                      <option value="No">No</option>
                      <option value="Yes">Yes</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">Device Protection</label>
                    <select
                      value={formData.deviceProtection}
                      onChange={(e) => setFormData({ ...formData, deviceProtection: e.target.value as any })}
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-medium text-slate-900 dark:text-white"
                    >
                      <option value="No">No</option>
                      <option value="Yes">Yes</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">Streaming TV</label>
                    <select
                      value={formData.streamingTV}
                      onChange={(e) => setFormData({ ...formData, streamingTV: e.target.value as any })}
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-medium text-slate-900 dark:text-white"
                    >
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">Streaming Movies</label>
                    <select
                      value={formData.streamingMovies}
                      onChange={(e) => setFormData({ ...formData, streamingMovies: e.target.value as any })}
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-medium text-slate-900 dark:text-white"
                    >
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Section 3: Billing & Contract Terms */}
              <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800 mt-4">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-brand-600 dark:text-brand-400">
                  3. Contract & Billing Details
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">Contract Type</label>
                    <select
                      value={formData.contract}
                      onChange={(e) => setFormData({ ...formData, contract: e.target.value as any })}
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold text-slate-900 dark:text-white"
                    >
                      <option value="Month-to-month">Month-to-month</option>
                      <option value="One year">One year</option>
                      <option value="Two year">Two year</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">Paperless Billing</label>
                    <select
                      value={formData.paperlessBilling}
                      onChange={(e) => setFormData({ ...formData, paperlessBilling: e.target.value as any })}
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-medium text-slate-900 dark:text-white"
                    >
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">Payment Method</label>
                    <select
                      value={formData.paymentMethod}
                      onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value as any })}
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-medium text-slate-900 dark:text-white"
                    >
                      <option value="Electronic check">Electronic check</option>
                      <option value="Mailed check">Mailed check</option>
                      <option value="Bank transfer (automatic)">Bank transfer (automatic)</option>
                      <option value="Credit card (automatic)">Credit card (automatic)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">Monthly Charges ($)</label>
                    <input
                      type="number"
                      step="0.01"
                      value={formData.monthlyCharges}
                      onChange={(e) => updateMonthly(parseFloat(e.target.value) || 0)}
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold text-slate-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">Total Charges ($)</label>
                    <input
                      type="number"
                      step="0.01"
                      value={formData.totalCharges}
                      onChange={(e) => setFormData({ ...formData, totalCharges: parseFloat(e.target.value) || 0 })}
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold text-slate-900 dark:text-white"
                    />
                  </div>
                </div>
              </div>

              {/* Form Action Buttons */}
              <div className="pt-6 border-t border-slate-100 dark:border-slate-800 mt-6 flex justify-end gap-3">
                <Button type="button" variant="outline" size="md" onClick={handleReset}>
                  Reset
                </Button>
                <Button
                  type="submit"
                  variant="gradient"
                  size="md"
                  isLoading={isLoading}
                  icon={<Sparkles className="w-4 h-4" />}
                >
                  Predict Customer Risk
                </Button>
              </div>
            </Card>
          </form>
        </div>

        {/* Right Result Output Panel (5 cols) */}
        <div className="lg:col-span-5">
          {result ? (
            <div className="space-y-6 sticky top-24">
              <Card glow={result.prediction === 'Churn' ? 'purple' : 'blue'}>
                <CardHeader
                  title="Prediction Result Card"
                  subtitle={`Evaluated via ${result.evaluatedModel}`}
                  action={<RiskBadge level={result.riskLevel} />}
                />

                {/* Meter Gauge */}
                <GaugeChart
                  score={result.churnProbability}
                  title="Churn Probability"
                  subtitle={`Model Confidence Score: ${result.confidenceScore}%`}
                />

                {/* Probability Stats Row */}
                <div className="grid grid-cols-2 gap-3 mb-4 text-center">
                  <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800">
                    <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-300 block uppercase">Retention Probability</span>
                    <span className="text-xl font-black text-emerald-600 dark:text-emerald-400">{result.retentionProbability}%</span>
                  </div>
                  <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800">
                    <span className="text-[10px] font-bold text-rose-700 dark:text-rose-300 block uppercase">Churn Probability</span>
                    <span className="text-xl font-black text-rose-600 dark:text-rose-400">{result.churnProbability}%</span>
                  </div>
                </div>

                {/* Status Callout */}
                <div className={`p-4 rounded-2xl border flex items-center justify-between text-xs font-bold ${
                  result.prediction === 'Churn'
                    ? 'bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-950/50 dark:text-rose-200 dark:border-rose-800'
                    : 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-200 dark:border-emerald-800'
                }`}>
                  <div className="flex items-center gap-2">
                    {result.prediction === 'Churn' ? (
                      <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0" />
                    ) : (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    )}
                    <div>
                      <p className="text-sm">Prediction Status: Customer Likely to {result.prediction.toUpperCase()}</p>
                      <p className="text-[11px] font-normal opacity-80">
                        {result.prediction === 'Churn'
                          ? 'High churn vulnerability detected. Immediate intervention recommended.'
                          : 'Healthy customer retention index. Customer account is stable.'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Key Risk Factors / Feature Contribution */}
                <div className="mt-6 space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                    <ShieldAlert className="w-4 h-4 text-brand-500" />
                    Feature Contribution Breakdown
                  </h4>
                  <div className="space-y-2">
                    {result.keyFactors.map((factor, idx) => (
                      <div key={idx} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 text-xs">
                        <div className="flex items-center justify-between font-bold text-slate-900 dark:text-white">
                          <span>{factor.feature}</span>
                          <span className={factor.impact > 0 ? 'text-rose-500' : 'text-emerald-500'}>
                            {factor.impact > 0 ? `+${factor.impact}% Churn Risk` : `${factor.impact}% Retention`}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">{factor.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Business Recommendation */}
                <div className="mt-6 space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                    <Lightbulb className="w-4 h-4 text-amber-500" />
                    Business Recommendation
                  </h4>
                  <div className="space-y-2">
                    {result.businessRecommendations.map((rec, idx) => (
                      <div key={idx} className="p-3 rounded-xl bg-brand-50/50 dark:bg-brand-950/30 border border-brand-100 dark:border-brand-900/50 text-xs text-slate-800 dark:text-slate-200 flex items-start gap-2">
                        <ChevronRight className="w-4 h-4 text-brand-500 shrink-0 mt-0.5" />
                        <span>{rec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            </div>
          ) : (
            <Card hoverEffect={false} className="h-full flex flex-col items-center justify-center p-10 text-center min-h-[500px]">
              <div className="p-4 rounded-full bg-brand-50 dark:bg-brand-950/50 text-brand-600 dark:text-brand-400 mb-4">
                <BrainCircuit className="w-10 h-10 animate-pulse" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Awaiting Model Evaluation</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs mt-2 leading-relaxed">
                Fill out the customer service inputs on the left and click <strong>"Predict Customer Risk"</strong> to render the probability gauge and retention recommendations.
              </p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};
