import React, { useEffect, useState } from 'react';
import { Cpu, Award, Zap, Clock, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';
import { modelService } from '../../services/modelService';
import { MLModelMetric } from '../../types';

export const MlModelsPage: React.FC = () => {
  const [models, setModels] = useState<MLModelMetric[]>([]);

  useEffect(() => {
    modelService.getModelMetrics().then(setModels);
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      {/* Header */}
      <div>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Machine Learning Model Performance & Benchmark</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Comparative evaluation across Accuracy, Precision, Recall, F1 Score, ROC AUC, and Inference Latency</p>
      </div>

      {/* Model Cards Grid */}
      <div className="grid-responsive" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
        {models.map((m) => (
          <div
            key={m.id}
            className="glass-panel"
            style={{
              padding: '28px',
              position: 'relative',
              border: m.isBestModel ? '2px solid rgba(245, 158, 11, 0.6)' : '1px solid var(--border-color)',
              background: m.isBestModel ? 'rgba(245, 158, 11, 0.04)' : 'var(--bg-card)'
            }}
          >
            {m.isBestModel && (
              <div style={{
                position: 'absolute',
                top: '-14px',
                right: '20px',
                background: 'linear-gradient(135deg, #F59E0B, #D97706)',
                color: '#FFF',
                padding: '4px 14px',
                borderRadius: '20px',
                fontSize: '0.78rem',
                fontWeight: 800,
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                boxShadow: '0 4px 12px rgba(245, 158, 11, 0.4)'
              }}>
                <Award size={14} /> Production Model Choice
              </div>
            )}

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <div style={{
                width: '44px',
                height: '44px',
                borderRadius: '12px',
                background: m.isBestModel ? 'rgba(245, 158, 11, 0.2)' : 'rgba(99, 102, 241, 0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: m.isBestModel ? '#FDE047' : '#818CF8'
              }}>
                <Cpu size={22} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700 }}>{m.modelName}</h3>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{m.algorithm}</span>
              </div>
            </div>

            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '20px', lineHeight: 1.5 }}>
              {m.description}
            </p>

            {/* Metrics List */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '20px' }}>
              <div style={{ padding: '10px', borderRadius: '8px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)' }}>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Accuracy</span>
                <p style={{ fontSize: '1.1rem', fontWeight: 800, color: '#10B981' }}>{m.accuracy}%</p>
              </div>

              <div style={{ padding: '10px', borderRadius: '8px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)' }}>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>ROC AUC</span>
                <p style={{ fontSize: '1.1rem', fontWeight: 800, color: '#818CF8' }}>{m.rocAuc}%</p>
              </div>

              <div style={{ padding: '10px', borderRadius: '8px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)' }}>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Precision</span>
                <p style={{ fontSize: '1.0rem', fontWeight: 700 }}>{m.precision}%</p>
              </div>

              <div style={{ padding: '10px', borderRadius: '8px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)' }}>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Recall</span>
                <p style={{ fontSize: '1.0rem', fontWeight: 700 }}>{m.recall}%</p>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: 'var(--text-muted)', paddingTop: '12px', borderTop: '1px solid var(--border-color)' }}>
              <span>Train Time: <strong>{m.trainingTimeMs}ms</strong></span>
              <span>Inference: <strong>{m.predictionTimeMs}ms</strong></span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
