import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, CreditCard, Activity, DollarSign, Check, ArrowRight, ArrowLeft, RotateCcw, X } from 'lucide-react';
import { customerService } from '../../services/customerService';
import { SubscriptionPlan, ContractType, PaymentMethod } from '../../types';
import { Toast } from '../../components/ui/Toast';

export const AddCustomerPage: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3 | 4>(1);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const navigate = useNavigate();

  // Section A: Personal Information
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [gender, setGender] = useState('Female');
  const [seniorCitizen, setSeniorCitizen] = useState(false);

  // Section B: Subscription Details
  const [subscriptionPlan, setSubscriptionPlan] = useState<SubscriptionPlan>('Standard');
  const [contractType, setContractType] = useState<ContractType>('Month-to-Month');
  const [tenureMonths, setTenureMonths] = useState(12);

  // Section C: Service Usage
  const [streamingUsageHours, setStreamingUsageHours] = useState(45);
  const [deviceCount, setDeviceCount] = useState(3);
  const [supportTicketsCount, setSupportTicketsCount] = useState(1);

  // Section D: Billing Information
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Credit Card');
  const [monthlyCharges, setMonthlyCharges] = useState(79.99);
  const [paperlessBilling, setPaperlessBilling] = useState(true);

  const handleReset = () => {
    setName('');
    setEmail('');
    setPhone('');
    setSubscriptionPlan('Standard');
    setContractType('Month-to-Month');
    setTenureMonths(12);
    setStreamingUsageHours(45);
    setDeviceCount(3);
    setSupportTicketsCount(1);
    setPaymentMethod('Credit Card');
    setMonthlyCharges(79.99);
    setCurrentStep(1);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const created = await customerService.createCustomer({
      name: name || 'Alex Johnson',
      email: email || 'alex.j@enterprise.com',
      phone: phone || '+1 (555) 345-6789',
      subscriptionPlan,
      contractType,
      paymentMethod,
      monthlyCharges,
      totalCharges: monthlyCharges * tenureMonths,
      tenureMonths,
      supportTicketsCount,
      streamingUsageHours,
      deviceCount,
      paperlessBilling,
      lastLoginDate: new Date().toISOString().split('T')[0]
    });

    setToastMessage(`Successfully registered customer ${created.name} (${created.id})`);
    setTimeout(() => {
      navigate('/customers');
    }, 1200);
  };

  return (
    <div style={{ maxWidth: '880px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Header */}
      <div>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Register New Customer Account</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Multi-step onboarding form to populate ML retention tracking engine</p>
      </div>

      {/* Stepper Wizard Indicator */}
      <div className="glass-panel" style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        {[
          { step: 1, label: 'Section A: Personal Info', icon: <User size={16} /> },
          { step: 2, label: 'Section B: Subscription', icon: <CreditCard size={16} /> },
          { step: 3, label: 'Section C: Usage Stats', icon: <Activity size={16} /> },
          { step: 4, label: 'Section D: Billing Details', icon: <DollarSign size={16} /> }
        ].map((item) => (
          <div
            key={item.step}
            onClick={() => setCurrentStep(item.step as any)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              cursor: 'pointer',
              opacity: currentStep === item.step ? 1 : 0.5
            }}
          >
            <div style={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              background: currentStep === item.step ? 'var(--primary-glow)' : 'rgba(255,255,255,0.08)',
              color: '#FFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 700,
              fontSize: '0.85rem'
            }}>
              {item.step}
            </div>
            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: currentStep === item.step ? '#F9FAFB' : 'var(--text-muted)' }}>
              {item.label}
            </span>
          </div>
        ))}
      </div>

      {/* Multi-step Form Card */}
      <div className="glass-panel" style={{ padding: '36px' }}>
        <form onSubmit={handleSave}>
          {/* STEP 1: Personal Info */}
          {currentStep === 1 && (
            <div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '20px' }}>Section A: Personal Information</h3>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div className="form-group">
                  <label className="form-label">Full Customer Name</label>
                  <input type="text" className="form-input" placeholder="e.g. Sarah Jenkins" value={name} onChange={(e) => setName(e.target.value)} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Enterprise Email</label>
                  <input type="email" className="form-input" placeholder="sarah.j@company.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Phone Number</label>
                  <input type="text" className="form-input" placeholder="+1 (555) 000-0000" value={phone} onChange={(e) => setPhone(e.target.value)} />
                </div>
                <div className="form-group">
                  <label className="form-label">Gender</label>
                  <select className="form-select" value={gender} onChange={(e) => setGender(e.target.value)}>
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                    <option value="Other">Other / Non-binary</option>
                  </select>
                </div>
              </div>

              <div style={{ marginTop: '12px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', fontSize: '0.9rem', color: 'var(--text-main)' }}>
                  <input type="checkbox" checked={seniorCitizen} onChange={(e) => setSeniorCitizen(e.target.checked)} />
                  Senior Citizen Account Holder (65+ years)
                </label>
              </div>
            </div>
          )}

          {/* STEP 2: Subscription Details */}
          {currentStep === 2 && (
            <div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '20px' }}>Section B: Subscription Details</h3>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div className="form-group">
                  <label className="form-label">Subscription Tier / Plan</label>
                  <select className="form-select" value={subscriptionPlan} onChange={(e) => setSubscriptionPlan(e.target.value as any)}>
                    <option value="Basic">Basic ($49.99/mo)</option>
                    <option value="Standard">Standard ($79.99/mo)</option>
                    <option value="Premium">Premium ($119.99/mo)</option>
                    <option value="Enterprise">Enterprise ($299.99/mo)</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Contract Type</label>
                  <select className="form-select" value={contractType} onChange={(e) => setContractType(e.target.value as any)}>
                    <option value="Month-to-Month">Month-to-Month (High Risk)</option>
                    <option value="One Year">One Year Commitment</option>
                    <option value="Two Year">Two Year Commitment (Lowest Churn)</option>
                  </select>
                </div>

                <div className="form-group" style={{ gridColumn: 'span 2' }}>
                  <label className="form-label">Tenure Duration: {tenureMonths} Months</label>
                  <input type="range" min="1" max="72" value={tenureMonths} onChange={(e) => setTenureMonths(parseInt(e.target.value))} style={{ width: '100%' }} />
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Service Usage */}
          {currentStep === 3 && (
            <div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '20px' }}>Section C: Service Usage & Activity</h3>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div className="form-group">
                  <label className="form-label">Avg Monthly Usage (Hours): {streamingUsageHours} hrs</label>
                  <input type="number" className="form-input" value={streamingUsageHours} onChange={(e) => setStreamingUsageHours(parseInt(e.target.value) || 0)} />
                </div>

                <div className="form-group">
                  <label className="form-label">Connected Devices Count</label>
                  <input type="number" className="form-input" min="1" max="20" value={deviceCount} onChange={(e) => setDeviceCount(parseInt(e.target.value) || 1)} />
                </div>

                <div className="form-group" style={{ gridColumn: 'span 2' }}>
                  <label className="form-label">Support Tickets Logged (Past 90 Days)</label>
                  <input type="number" className="form-input" min="0" max="20" value={supportTicketsCount} onChange={(e) => setSupportTicketsCount(parseInt(e.target.value) || 0)} />
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                    Note: Accounts with &gt;4 tickets have elevated churn probabilities.
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: Billing Details */}
          {currentStep === 4 && (
            <div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '20px' }}>Section D: Billing Information</h3>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div className="form-group">
                  <label className="form-label">Payment Method</label>
                  <select className="form-select" value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value as any)}>
                    <option value="Credit Card">Credit Card (Auto-pay)</option>
                    <option value="Bank Transfer">Bank Transfer (Auto-pay)</option>
                    <option value="Electronic Check">Electronic Check</option>
                    <option value="Mailed Check">Mailed Check</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Monthly Charge Amount ($)</label>
                  <input type="number" step="0.01" className="form-input" value={monthlyCharges} onChange={(e) => setMonthlyCharges(parseFloat(e.target.value) || 0)} />
                </div>
              </div>

              <div style={{ marginTop: '12px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', fontSize: '0.9rem', color: 'var(--text-main)' }}>
                  <input type="checkbox" checked={paperlessBilling} onChange={(e) => setPaperlessBilling(e.target.checked)} />
                  Enable Paperless Invoicing & E-mail Receipts
                </label>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '36px', paddingTop: '20px', borderTop: '1px solid var(--border-color)' }}>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button type="button" onClick={handleReset} className="btn btn-secondary">
                <RotateCcw size={16} /> Reset
              </button>
              <button type="button" onClick={() => navigate('/customers')} className="btn btn-danger">
                <X size={16} /> Cancel
              </button>
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              {currentStep > 1 && (
                <button type="button" onClick={() => setCurrentStep((currentStep - 1) as any)} className="btn btn-secondary">
                  <ArrowLeft size={16} /> Previous
                </button>
              )}

              {currentStep < 4 ? (
                <button type="button" onClick={() => setCurrentStep((currentStep + 1) as any)} className="btn btn-primary">
                  Next Step <ArrowRight size={16} />
                </button>
              ) : (
                <button type="submit" className="btn btn-primary" style={{ background: 'linear-gradient(135deg, #10B981, #059669)' }}>
                  <Check size={16} /> Save & Register Customer
                </button>
              )}
            </div>
          </div>
        </form>
      </div>

      {toastMessage && <Toast message={toastMessage} onClose={() => setToastMessage(null)} />}
    </div>
  );
};
