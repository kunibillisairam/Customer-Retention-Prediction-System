import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  User, 
  CreditCard, 
  Activity, 
  Zap, 
  ArrowLeft, 
  Mail, 
  Phone, 
  Calendar, 
  AlertTriangle, 
  CheckCircle,
  Clock
} from 'lucide-react';
import { customerService } from '../../services/customerService';
import { predictionService } from '../../services/predictionService';
import { Customer, PredictionResult } from '../../types';
import { RiskBadge } from '../../components/ui/RiskBadge';
import { RiskMeterGauge } from '../../components/ui/RiskMeterGauge';
import { Skeleton } from '../../components/ui/Skeleton';

export const CustomerDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [prediction, setPrediction] = useState<PredictionResult | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      customerService.getCustomerById(id).then((c) => {
        if (c) {
          setCustomer(c);
          // Run prediction for customer
          predictionService.predictCancellation({
            customerId: c.id,
            name: c.name,
            gender: 'Female',
            seniorCitizen: false,
            partner: true,
            dependents: false,
            tenureMonths: c.tenureMonths,
            subscriptionPlan: c.subscriptionPlan,
            contractType: c.contractType,
            paperlessBilling: c.paperlessBilling,
            paymentMethod: c.paymentMethod,
            monthlyCharges: c.monthlyCharges,
            totalCharges: c.totalCharges,
            supportTickets: c.supportTicketsCount,
            avgMonthlyUsageHours: c.streamingUsageHours,
            latePaymentsCount: c.status === 'At Risk' ? 2 : 0
          }).then((res) => {
            setPrediction(res);
            setLoading(false);
          });
        } else {
          setLoading(false);
        }
      });
    }
  }, [id]);

  if (loading) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <Skeleton height="120px" />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
          <Skeleton height="300px" />
          <Skeleton height="300px" />
        </div>
      </div>
    );
  }

  if (!customer) {
    return (
      <div className="glass-panel" style={{ padding: '48px', textAlign: 'center' }}>
        <AlertTriangle size={48} color="#EF4444" style={{ margin: '0 auto 16px auto' }} />
        <h2>Customer Record Not Found</h2>
        <p style={{ color: 'var(--text-muted)', margin: '12px 0 24px 0' }}>The requested customer ID {id} does not exist in the enterprise database.</p>
        <button onClick={() => navigate('/customers')} className="btn btn-primary">Back to Directory</button>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Back & Actions Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
        <button onClick={() => navigate('/customers')} className="btn btn-secondary btn-sm">
          <ArrowLeft size={16} /> Back to Directory
        </button>

        <button
          onClick={() => navigate('/prediction', { state: { customer } })}
          className="btn btn-primary"
        >
          <Zap size={18} /> Re-Run ML Prediction
        </button>
      </div>

      {/* Customer Profile Header Banner */}
      <div className="glass-panel" style={{ padding: '28px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '20px' }}>
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
            <div style={{
              width: '64px',
              height: '64px',
              borderRadius: '20px',
              background: 'linear-gradient(135deg, #6366F1, #A855F7)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFF',
              fontWeight: 800,
              fontSize: '1.5rem',
              boxShadow: '0 8px 20px rgba(99, 102, 241, 0.4)'
            }}>
              {customer.name.charAt(0)}
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <h1 style={{ fontSize: '1.6rem', fontWeight: 800 }}>{customer.name}</h1>
                <RiskBadge level={customer.riskLevel} />
              </div>
              <div style={{ display: 'flex', gap: '20px', marginTop: '6px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                <span style={{ fontFamily: 'monospace', color: '#818CF8' }}>ID: {customer.id}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Mail size={14} /> {customer.email}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Phone size={14} /> {customer.phone}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Calendar size={14} /> Joined {customer.joinDate}</span>
              </div>
            </div>
          </div>

          <div style={{ textAlign: 'right' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Monthly Bill Amount</span>
            <h2 style={{ fontSize: '2rem', fontWeight: 800, color: '#10B981' }}>${customer.monthlyCharges}</h2>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Total Spend: ${customer.totalCharges}</span>
          </div>
        </div>
      </div>

      {/* Grid: Details & Prediction Risk Gauge */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))', gap: '24px' }}>
        {/* Risk Gauge & Recommendation */}
        <div className="glass-panel" style={{ padding: '28px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Zap size={18} color="#F59E0B" /> Cancellation Risk Diagnostics
          </h3>

          {prediction && (
            <>
              <RiskMeterGauge probabilityPct={prediction.cancellationProbability} confidenceScore={prediction.confidenceScore} />

              <div style={{
                background: 'rgba(99, 102, 241, 0.1)',
                border: '1px solid rgba(99, 102, 241, 0.3)',
                borderRadius: '12px',
                padding: '16px',
                marginTop: '20px'
              }}>
                <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: '#818CF8', marginBottom: '4px' }}>
                  AI Business Retention Recommendation
                </h4>
                <p style={{ fontSize: '0.88rem', color: '#F9FAFB', lineHeight: 1.5 }}>
                  {prediction.businessRecommendation}
                </p>
              </div>
            </>
          )}
        </div>

        {/* Account & Usage Details */}
        <div className="glass-panel" style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Activity size={18} color="#6366F1" /> Subscription & Usage Metrics
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div style={{ padding: '14px', borderRadius: '10px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)' }}>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Subscription Plan</span>
              <p style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: '2px' }}>{customer.subscriptionPlan}</p>
            </div>
            <div style={{ padding: '14px', borderRadius: '10px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)' }}>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Contract Type</span>
              <p style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: '2px' }}>{customer.contractType}</p>
            </div>
            <div style={{ padding: '14px', borderRadius: '10px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)' }}>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Tenure Duration</span>
              <p style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: '2px' }}>{customer.tenureMonths} Months</p>
            </div>
            <div style={{ padding: '14px', borderRadius: '10px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)' }}>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Payment Method</span>
              <p style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: '2px' }}>{customer.paymentMethod}</p>
            </div>
            <div style={{ padding: '14px', borderRadius: '10px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)' }}>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Monthly Usage</span>
              <p style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: '2px' }}>{customer.streamingUsageHours} Hours</p>
            </div>
            <div style={{ padding: '14px', borderRadius: '10px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)' }}>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Support Tickets Logged</span>
              <p style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: '2px', color: customer.supportTicketsCount > 3 ? '#EF4444' : '#10B981' }}>
                {customer.supportTicketsCount} Tickets
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
