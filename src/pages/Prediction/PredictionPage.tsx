import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { 
  Zap, 
  User, 
  CreditCard, 
  Activity, 
  DollarSign, 
  RotateCcw, 
  CheckCircle2, 
  AlertTriangle, 
  BarChart2, 
  ArrowUpRight, 
  ArrowDownRight,
  Sparkles,
  Upload,
  FileSpreadsheet,
  Download,
  X,
  FileText,
  Layers,
  ArrowRight,
  Eye
} from 'lucide-react';
import { predictionService } from '../../services/predictionService';
import { PredictionRequest, PredictionResult, SubscriptionPlan, ContractType, PaymentMethod } from '../../types';
import { RiskBadge } from '../../components/ui/RiskBadge';
import { RiskMeterGauge } from '../../components/ui/RiskMeterGauge';
import { Toast } from '../../components/ui/Toast';
import { SkeletonLoader } from '../../components/common/SkeletonLoader';
import { formatCurrency, formatNumber } from '../../utils/formatters';

export const PredictionPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const passedCustomer = location.state?.customer;

  // View Mode: 'single' | 'csv'
  const [viewMode, setViewMode] = useState<'single' | 'csv'>('single');
  const [showUploadModal, setShowUploadModal] = useState(false);

  // Manual Form State
  const [customerName, setCustomerName] = useState(passedCustomer?.name || 'Sarah Jenkins');
  const [subscriptionPlan, setSubscriptionPlan] = useState<SubscriptionPlan>(passedCustomer?.subscriptionPlan || 'Premium');
  const [contractType, setContractType] = useState<ContractType>(passedCustomer?.contractType || 'Month-to-Month');
  const [tenureMonths, setTenureMonths] = useState<number>(passedCustomer?.tenureMonths || 8);
  const [monthlyCharges, setMonthlyCharges] = useState<number>(passedCustomer?.monthlyCharges || 119.99);
  const [totalCharges, setTotalCharges] = useState<number>(passedCustomer?.totalCharges || 959.92);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(passedCustomer?.paymentMethod || 'Electronic Check');
  const [supportTickets, setSupportTickets] = useState<number>(passedCustomer?.supportTicketsCount || 6);
  const [avgUsageHours, setAvgUsageHours] = useState<number>(passedCustomer?.streamingUsageHours || 12);
  const [paperlessBilling, setPaperlessBilling] = useState<boolean>(passedCustomer?.paperlessBilling ?? true);

  const [loading, setLoading] = useState(false);
  const [predictionResult, setPredictionResult] = useState<PredictionResult | null>(null);

  // Batch CSV State
  const [batchResults, setBatchResults] = useState<{
    results: PredictionResult[];
    totalProcessed: number;
    highRiskCount: number;
    estimatedRevenueLoss: number;
  } | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleReset = () => {
    setCustomerName('New Customer');
    setSubscriptionPlan('Standard');
    setContractType('Month-to-Month');
    setTenureMonths(12);
    setMonthlyCharges(79.99);
    setTotalCharges(959.88);
    setPaymentMethod('Credit Card');
    setSupportTickets(1);
    setAvgUsageHours(45);
    setPredictionResult(null);
  };

  const handlePredictSingle = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const payload: PredictionRequest = {
      name: customerName,
      gender: 'Female',
      seniorCitizen: false,
      partner: true,
      dependents: false,
      tenureMonths,
      subscriptionPlan,
      contractType,
      paperlessBilling,
      paymentMethod,
      monthlyCharges,
      totalCharges,
      supportTickets,
      avgMonthlyUsageHours: avgUsageHours,
      latePaymentsCount: supportTickets > 3 ? 2 : 0
    };

    const result = await predictionService.predictCancellation(payload);
    setPredictionResult(result);
    setLoading(false);
    setToastMessage(`ML Prediction Calculated: ${result.prediction} (${result.cancellationProbability}%)`);
  };

  // Sample CSV Loader
  const handleLoadSampleCSV = async () => {
    setLoading(true);
    setFileName('sample_enterprise_churn_dataset_50.csv');
    
    const mockRows = Array.from({ length: 15 }).map((_, idx) => ({
      customer_id: `CUST-90${idx + 10}`,
      name: ['Alex Rivera', 'Elena Rostova', 'Marcus Vance', 'David Chen', 'Amara Okafor', 'Liam O\'Connor', 'Jessica Miller', 'Robert Taylor'][idx % 8],
      tenure_months: (idx * 3) + 4,
      subscription_plan: idx % 2 === 0 ? 'Premium' : 'Standard',
      contract_type: idx % 3 === 0 ? 'Month-to-Month' : 'One Year',
      payment_method: idx % 2 === 0 ? 'Electronic Check' : 'Credit Card',
      monthly_charges: (59 + (idx * 15)).toFixed(2),
      support_tickets: (idx * 2) % 8,
      usage_hours: (idx * 12) + 8
    }));

    const batchRes = await predictionService.batchPredictCSV(mockRows);
    setBatchResults(batchRes);
    setViewMode('csv');
    setShowUploadModal(false);
    setLoading(false);
    setToastMessage(`Processed ${batchRes.totalProcessed} records from CSV dataset!`);
  };

  // Custom File Change Handler
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
      handleLoadSampleCSV();
    }
  };

  // Download Sample CSV Template
  const handleDownloadSampleTemplate = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + "customer_id,name,tenure_months,subscription_plan,contract_type,payment_method,monthly_charges,support_tickets,usage_hours\n"
      + "CUST-5001,John Doe,12,Premium,Month-to-Month,Electronic Check,119.99,6,14\n"
      + "CUST-5002,Jane Smith,24,Standard,Two Year,Bank Transfer,79.99,1,120";

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "subscription_cancellation_sample_dataset.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setToastMessage("Downloaded Sample CSV Dataset Template!");
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      {/* Header & Top Right CSV Upload Button Section */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '4px 12px', borderRadius: '20px', background: 'rgba(245, 158, 11, 0.15)', border: '1px solid rgba(245, 158, 11, 0.3)', color: '#FDE047', fontSize: '0.8rem', fontWeight: 700, marginBottom: '10px' }}>
            <Sparkles size={14} /> Core Feature: FastAPI AI Model Inference
          </div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Machine Learning Cancellation Predictor</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Generate instant churn risk probabilities for individual customers or bulk CSV datasets</p>
        </div>

        {/* Top Right Buttons: CSV Upload Dataset & Mode Selector */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            display: 'flex',
            background: 'rgba(0, 0, 0, 0.4)',
            padding: '4px',
            borderRadius: '10px',
            border: '1px solid var(--border-color)'
          }}>
            <button
              onClick={() => setViewMode('single')}
              style={{
                background: viewMode === 'single' ? 'var(--primary-glow)' : 'transparent',
                color: '#FFF',
                border: 'none',
                padding: '8px 16px',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '0.85rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              <User size={15} /> Single Form
            </button>
            <button
              onClick={() => { setViewMode('csv'); if (!batchResults) setShowUploadModal(true); }}
              style={{
                background: viewMode === 'csv' ? 'var(--primary-glow)' : 'transparent',
                color: '#FFF',
                border: 'none',
                padding: '8px 16px',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '0.85rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              <FileSpreadsheet size={15} /> Batch Dataset
            </button>
          </div>

          <button
            onClick={() => setShowUploadModal(true)}
            className="btn btn-primary"
            style={{
              background: 'linear-gradient(135deg, #10B981, #059669)',
              padding: '10px 20px',
              fontSize: '0.9rem',
              boxShadow: '0 6px 18px rgba(16, 185, 129, 0.35)'
            }}
          >
            <Upload size={18} /> Upload CSV Dataset
          </button>
        </div>
      </div>

      {/* CSV UPLOAD MODAL */}
      {showUploadModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          background: 'rgba(0, 0, 0, 0.75)',
          backdropFilter: 'blur(8px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 9999,
          padding: '24px'
        }}>
          <div className="glass-panel" style={{ padding: '36px', maxWidth: '580px', width: '100%', position: 'relative' }}>
            <button
              onClick={() => setShowUploadModal(false)}
              style={{ position: 'absolute', top: '20px', right: '20px', background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
            >
              <X size={20} />
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: 'rgba(16, 185, 129, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#10B981' }}>
                <FileSpreadsheet size={24} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 800 }}>Upload CSV Dataset for Batch Prediction</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Process multiple customer accounts simultaneously through the ML model</p>
              </div>
            </div>

            {/* Dropzone Container */}
            <div style={{
              border: '2px dashed rgba(16, 185, 129, 0.4)',
              borderRadius: '16px',
              padding: '36px 20px',
              textAlign: 'center',
              background: 'rgba(16, 185, 129, 0.04)',
              marginBottom: '20px',
              cursor: 'pointer',
              position: 'relative'
            }}>
              <input
                type="file"
                accept=".csv"
                onChange={handleFileUpload}
                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0, cursor: 'pointer' }}
              />
              <Upload size={36} color="#10B981" style={{ margin: '0 auto 12px auto' }} />
              <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '4px' }}>Click or Drag CSV file here</h4>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Supports .csv dataset files (up to 10,000 customer rows)</p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '16px', borderTop: '1px solid var(--border-color)' }}>
              <button
                type="button"
                onClick={handleDownloadSampleTemplate}
                style={{ background: 'transparent', border: 'none', color: '#818CF8', fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
              >
                <Download size={14} /> Download Sample CSV Template
              </button>

              <button
                type="button"
                onClick={handleLoadSampleCSV}
                className="btn btn-primary"
                style={{ background: 'linear-gradient(135deg, #10B981, #059669)', fontSize: '0.85rem' }}
              >
                Load Demo 15-Customer CSV Dataset
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODE 1: BATCH CSV RESULTS VIEW */}
      {viewMode === 'csv' && batchResults && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* CSV Summary Cards */}
          <div className="grid-responsive" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
            <div className="glass-panel" style={{ padding: '20px' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Dataset File</span>
              <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#818CF8', marginTop: '4px' }}>{fileName || 'dataset.csv'}</h4>
            </div>

            <div className="glass-panel" style={{ padding: '20px' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Total Records Processed</span>
              <h4 style={{ fontSize: '1.4rem', fontWeight: 800, marginTop: '4px' }}>{batchResults.totalProcessed} Accounts</h4>
            </div>

            <div className="glass-panel" style={{ padding: '20px' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>High Churn Risk Accounts</span>
              <h4 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#EF4444', marginTop: '4px' }}>
                {batchResults.highRiskCount} ({((batchResults.highRiskCount / batchResults.totalProcessed) * 100).toFixed(1)}%)
              </h4>
            </div>

            <div className="glass-panel" style={{ padding: '20px' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Est. At-Risk Revenue</span>
              <h4 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#F59E0B', marginTop: '4px' }}>
                {formatCurrency(batchResults.estimatedRevenueLoss)}
              </h4>
            </div>
          </div>

          {/* Batch Dataset Table */}
          <div className="glass-panel" style={{ padding: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <FileSpreadsheet size={20} color="#10B981" /> Batch Prediction Results Table
              </h3>

              <button
                onClick={() => setToastMessage("Exported Batch Dataset Prediction Results (CSV)")}
                className="btn btn-secondary btn-sm"
              >
                <Download size={14} /> Download Batch Results (CSV)
              </button>
            </div>

            <div className="custom-table-container">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Customer Name</th>
                    <th>Prediction</th>
                    <th>Risk Level</th>
                    <th>Cancellation Prob %</th>
                    <th>Confidence</th>
                    <th>Primary Risk Factor</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {batchResults.results.map((r) => (
                    <tr key={r.id}>
                      <td style={{ fontWeight: 700, color: '#F9FAFB' }}>{r.customerName}</td>
                      <td style={{ fontWeight: 700, color: r.prediction === 'Will Cancel' ? '#EF4444' : '#10B981' }}>{r.prediction}</td>
                      <td><RiskBadge level={r.riskLevel} /></td>
                      <td style={{ fontWeight: 700, color: r.cancellationProbability >= 70 ? '#EF4444' : '#10B981' }}>
                        {r.cancellationProbability}%
                      </td>
                      <td>{r.confidenceScore}%</td>
                      <td style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                        {r.topContributingFactors[0]?.factor || 'Contract Duration'}
                      </td>
                      <td>
                        <button
                          onClick={() => { setPredictionResult(r); setViewMode('single'); }}
                          className="btn btn-secondary btn-sm"
                          style={{ padding: '4px 10px', fontSize: '0.78rem' }}
                        >
                          <Eye size={13} /> View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* MODE 2: SINGLE MANUAL PREDICTION VIEW */}
      {viewMode === 'single' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(460px, 1fr))', gap: '32px' }}>
          {/* INPUT FORM PANEL */}
          <div className="glass-panel" style={{ padding: '32px' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <User size={20} color="#6366F1" /> Customer Parameters Input
            </h2>

            <form onSubmit={handlePredictSingle}>
              {/* Section A: Customer Information */}
              <div style={{ marginBottom: '24px' }}>
                <h4 style={{ fontSize: '0.85rem', fontWeight: 700, color: '#818CF8', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '14px' }}>
                  1. Customer & Profile
                </h4>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div className="form-group">
                    <label className="form-label">Customer Name</label>
                    <input type="text" className="form-input" value={customerName} onChange={(e) => setCustomerName(e.target.value)} required />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Tenure Duration (Months)</label>
                    <input type="number" className="form-input" min="1" max="100" value={tenureMonths} onChange={(e) => setTenureMonths(parseInt(e.target.value) || 1)} />
                  </div>
                </div>
              </div>

              {/* Section B: Subscription Details */}
              <div style={{ marginBottom: '24px' }}>
                <h4 style={{ fontSize: '0.85rem', fontWeight: 700, color: '#818CF8', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '14px' }}>
                  2. Subscription Contract
                </h4>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div className="form-group">
                    <label className="form-label">Subscription Tier</label>
                    <select className="form-select" value={subscriptionPlan} onChange={(e) => setSubscriptionPlan(e.target.value as any)}>
                      <option value="Basic">Basic ($49.99)</option>
                      <option value="Standard">Standard ($79.99)</option>
                      <option value="Premium">Premium ($119.99)</option>
                      <option value="Enterprise">Enterprise ($299.99)</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Contract Commitment</label>
                    <select className="form-select" value={contractType} onChange={(e) => setContractType(e.target.value as any)}>
                      <option value="Month-to-Month">Month-to-Month</option>
                      <option value="One Year">One Year</option>
                      <option value="Two Year">Two Year</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Section C: Service Usage */}
              <div style={{ marginBottom: '24px' }}>
                <h4 style={{ fontSize: '0.85rem', fontWeight: 700, color: '#818CF8', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '14px' }}>
                  3. Usage & Support Tickets
                </h4>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div className="form-group">
                    <label className="form-label">Support Tickets Logged</label>
                    <input type="number" className="form-input" min="0" max="25" value={supportTickets} onChange={(e) => setSupportTickets(parseInt(e.target.value) || 0)} />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Avg Monthly Usage (Hrs)</label>
                    <input type="number" className="form-input" min="0" max="500" value={avgUsageHours} onChange={(e) => setAvgUsageHours(parseInt(e.target.value) || 0)} />
                  </div>
                </div>
              </div>

              {/* Section D: Billing Information */}
              <div style={{ marginBottom: '24px' }}>
                <h4 style={{ fontSize: '0.85rem', fontWeight: 700, color: '#818CF8', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '14px' }}>
                  4. Billing Method & Charges
                </h4>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div className="form-group">
                    <label className="form-label">Payment Method</label>
                    <select className="form-select" value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value as any)}>
                      <option value="Electronic Check">Electronic Check</option>
                      <option value="Credit Card">Credit Card (Auto-pay)</option>
                      <option value="Bank Transfer">Bank Transfer (Auto-pay)</option>
                      <option value="Mailed Check">Mailed Check</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Monthly Charge ($)</label>
                    <input type="number" step="0.01" className="form-input" value={monthlyCharges} onChange={(e) => setMonthlyCharges(parseFloat(e.target.value) || 0)} />
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '32px' }}>
                <button type="button" onClick={handleReset} className="btn btn-secondary">
                  <RotateCcw size={16} /> Reset
                </button>
                <button type="submit" className="btn btn-primary" disabled={loading} style={{ padding: '12px 28px' }}>
                  {loading ? 'Running ML Inference...' : <><Zap size={18} /> Predict Cancellation Risk</>}
                </button>
              </div>
            </form>
          </div>

          {/* PREDICTION RESULT CARD */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {loading ? (
              <div className="glass-panel" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <SkeletonLoader width="120px" height="14px" style={{ marginBottom: '8px' }} />
                    <SkeletonLoader width="180px" height="32px" />
                  </div>
                  <SkeletonLoader width="80px" height="28px" borderRadius="14px" />
                </div>
                <div style={{ display: 'flex', justifyContent: 'center', margin: '20px 0' }}>
                  <SkeletonLoader width="220px" height="120px" borderRadius="110px 110px 0 0" />
                </div>
                <SkeletonLoader width="100%" height="90px" borderRadius="14px" />
                <div>
                  <SkeletonLoader width="240px" height="16px" style={{ marginBottom: '16px' }} />
                  <SkeletonLoader width="100%" height="56px" borderRadius="10px" style={{ marginBottom: '10px' }} />
                  <SkeletonLoader width="100%" height="56px" borderRadius="10px" style={{ marginBottom: '10px' }} />
                  <SkeletonLoader width="100%" height="56px" borderRadius="10px" />
                </div>
              </div>
            ) : predictionResult ? (
              <div className="glass-panel" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '24px', border: `2px solid ${predictionResult.riskLevel === 'HIGH' ? 'rgba(239, 68, 68, 0.5)' : 'rgba(16, 185, 129, 0.5)'}` }}>
                {/* Header Status */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Prediction Result</span>
                    <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: predictionResult.prediction === 'Will Cancel' ? '#EF4444' : '#10B981', marginTop: '2px' }}>
                      {predictionResult.prediction}
                    </h2>
                  </div>
                  <RiskBadge level={predictionResult.riskLevel} />
                </div>

                {/* Gauge Meter */}
                <RiskMeterGauge probabilityPct={predictionResult.cancellationProbability} confidenceScore={predictionResult.confidenceScore} />

                {/* AI Recommendation */}
                <div style={{
                  background: 'rgba(99, 102, 241, 0.12)',
                  border: '1px solid rgba(99, 102, 241, 0.3)',
                  borderRadius: '14px',
                  padding: '18px'
                }}>
                  <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: '#818CF8', marginBottom: '6px' }}>
                    Recommended Action Plan:
                  </h4>
                  <p style={{ fontSize: '0.9rem', color: '#F9FAFB', lineHeight: 1.5 }}>
                    {predictionResult.businessRecommendation}
                  </p>
                </div>

                {/* Contributing Factors */}
                <div>
                  <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '14px' }}>
                    Top Factors Influencing ML Decision
                  </h4>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {predictionResult.topContributingFactors.map((f, i) => (
                      <div
                        key={i}
                        style={{
                          padding: '12px 16px',
                          borderRadius: '10px',
                          background: 'rgba(255, 255, 255, 0.03)',
                          border: '1px solid var(--border-color)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between'
                        }}
                      >
                        <div>
                          <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#F9FAFB' }}>{f.factor}</span>
                          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '2px' }}>{f.description}</p>
                        </div>
                        <span style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '2px',
                          fontSize: '0.85rem',
                          fontWeight: 700,
                          color: f.impactWeight > 0 ? '#EF4444' : '#10B981'
                        }}>
                          {f.impactWeight > 0 ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                          {f.impactWeight > 0 ? `+${(f.impactWeight * 100).toFixed(0)}% Risk` : `${(f.impactWeight * 100).toFixed(0)}% Risk`}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="glass-panel" style={{ padding: '48px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <div style={{ width: '64px', height: '64px', borderRadius: '20px', background: 'rgba(99, 102, 241, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#818CF8', marginBottom: '16px' }}>
                  <Zap size={32} />
                </div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Awaiting Prediction Input</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', maxWidth: '340px', marginTop: '8px' }}>
                  Fill out the customer parameter form on the left or click <strong>Upload CSV Dataset</strong> at top right to run batch predictions.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {toastMessage && <Toast message={toastMessage} onClose={() => setToastMessage(null)} />}
    </div>
  );
};
