import React from 'react';
import { FileSpreadsheet, Upload, Download, UserPlus, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { datasetService } from '../../services/datasetService';

interface DatasetEmptyStateProps {
  onOpenUpload: () => void;
  title?: string;
  subtitle?: string;
}

export const DatasetEmptyState: React.FC<DatasetEmptyStateProps> = ({
  onOpenUpload,
  title = "No Customer Dataset Uploaded",
  subtitle = "Upload your customer dataset (CSV format) or download a sample CSV template to activate machine learning churn risk predictions, subscriber analytics, and retention reports."
}) => {
  const navigate = useNavigate();

  const handleDownloadAndLoadSample = () => {
    datasetService.downloadSampleCSV();
  };

  return (
    <div className="glass-panel" style={{
      padding: '48px 32px',
      textAlign: 'center',
      borderRadius: '24px',
      margin: '20px 0',
      background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(239, 246, 255, 0.9) 100%)',
      border: '1px solid rgba(59, 130, 246, 0.25)',
      boxShadow: '0 15px 35px rgba(59, 130, 246, 0.12)'
    }}>
      <div style={{
        width: '72px',
        height: '72px',
        borderRadius: '20px',
        background: 'linear-gradient(135deg, #2563EB 0%, #3B82F6 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#FFFFFF',
        margin: '0 auto 20px auto',
        boxShadow: '0 10px 25px rgba(37, 99, 235, 0.35)'
      }}>
        <FileSpreadsheet size={36} />
      </div>

      <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '10px' }}>
        {title}
      </h2>

      <p style={{
        fontSize: '0.95rem',
        color: 'var(--text-muted)',
        maxWidth: '620px',
        margin: '0 auto 28px auto',
        lineHeight: 1.6
      }}>
        {subtitle}
      </p>

      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap', gap: '14px' }}>
        <button onClick={onOpenUpload} className="btn btn-primary" style={{ padding: '12px 24px', fontSize: '0.95rem' }}>
          <Upload size={18} /> Upload Dataset (CSV)
        </button>

        <button onClick={handleDownloadAndLoadSample} className="btn btn-secondary" style={{ padding: '12px 20px', fontSize: '0.95rem' }}>
          <Download size={18} /> Download Sample CSV Template
        </button>

        <button onClick={() => navigate('/customers/add')} className="btn btn-secondary" style={{ padding: '12px 20px', fontSize: '0.95rem' }}>
          <UserPlus size={18} /> Add Single Customer
        </button>
      </div>

      <div style={{
        marginTop: '28px',
        paddingTop: '20px',
        borderTop: '1px solid rgba(59, 130, 246, 0.15)',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        fontSize: '0.82rem',
        color: 'var(--primary)',
        fontWeight: 600
      }}>
        <Sparkles size={16} />
        <span>ML Engine Ready • Auto-analyzes Churn Risk & Contract Factors</span>
      </div>
    </div>
  );
};
