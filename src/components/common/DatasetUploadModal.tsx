import React, { useState, useRef, useEffect } from 'react';
import { Upload, FileSpreadsheet, Download, X, CheckCircle2, AlertCircle, RefreshCw, Activity } from 'lucide-react';
import { datasetService } from '../../services/datasetService';

interface DatasetUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: (count: number) => void;
}

export const DatasetUploadModal: React.FC<DatasetUploadModalProps> = ({
  isOpen,
  onClose,
  onSuccess
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successCount, setSuccessCount] = useState<number | null>(null);
  const [progress, setProgress] = useState<{ percent: number, processed: number, total: number } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleProgress = (e: any) => {
      if (e.detail) {
        setProgress({ percent: e.detail.progress, processed: e.detail.processed, total: e.detail.total });
      }
    };
    window.addEventListener('dataset-upload-progress', handleProgress);
    return () => window.removeEventListener('dataset-upload-progress', handleProgress);
  }, []);

  if (!isOpen) return null;

  const handleFile = async (file: File) => {
    if (!file.name.endsWith('.csv') && !file.type.includes('csv') && !file.type.includes('text')) {
      setError('Please select a valid CSV file (.csv).');
      return;
    }

    setLoading(true);
    setError(null);
    setSuccessCount(null);

    try {
      setProgress({ percent: 0, processed: 0, total: 0 });
      const text = await file.text();
      const loadedCustomers = await datasetService.parseAndLoadCSV(text);
      setSuccessCount(loadedCustomers.length);
      if (onSuccess) onSuccess(loadedCustomers.length);
      setTimeout(() => {
        onClose();
        setSuccessCount(null);
        setProgress(null);
      }, 2500);
    } catch (err: any) {
      setError(err?.message || 'Failed to parse CSV dataset. Please check file formatting.');
    } finally {
      setLoading(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(0, 0, 0, 0.65)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '20px'
    }}>
      <div className="glass-panel" style={{
        width: '100%',
        maxWidth: '560px',
        padding: '28px',
        borderRadius: '20px',
        position: 'relative',
        background: 'var(--bg-secondary)',
        boxShadow: '0 20px 40px rgba(0,0,0,0.3)'
      }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '42px',
              height: '42px',
              borderRadius: '12px',
              background: 'rgba(59, 130, 246, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--primary)'
            }}>
              <FileSpreadsheet size={24} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-main)' }}>Upload Customer Dataset</h3>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Import your customer CSV to power ML predictions & analytics</p>
            </div>
          </div>

          <button
            onClick={onClose}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--text-muted)',
              cursor: 'pointer',
              padding: '6px'
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Dropzone */}
        <div
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          style={{
            border: isDragging ? '2px dashed #3B82F6' : '2px dashed var(--border-color)',
            background: isDragging ? 'rgba(59, 130, 246, 0.1)' : 'rgba(224, 242, 254, 0.2)',
            borderRadius: '16px',
            padding: '36px 20px',
            textAlign: 'center',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            marginBottom: '20px'
          }}
        >
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept=".csv"
            style={{ display: 'none' }}
          />

          <div style={{
            width: '56px',
            height: '56px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #2563EB 0%, #3B82F6 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFFFFF',
            margin: '0 auto 16px auto',
            boxShadow: '0 8px 20px rgba(37, 99, 235, 0.3)'
          }}>
            {loading ? <RefreshCw className="animate-spin" size={28} /> : <Upload size={28} />}
          </div>

          <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '6px', color: 'var(--text-main)' }}>
            {loading ? 'Processing Dataset...' : 'Click to Upload or Drag & Drop CSV File'}
          </h4>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
            Supports CSV with Customer ID, Name, Contract, Plan, Monthly Charges, Tenure, Support Tickets, etc.
          </p>
        </div>

        {progress !== null && progress.total > 0 && (
          <div style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.85rem' }}>
              <span style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Activity size={14} color="#6366F1" /> Running ML Predictions...
              </span>
              <span style={{ fontWeight: 700, color: 'var(--text-main)' }}>{progress.percent}%</span>
            </div>
            <div style={{ height: '8px', background: 'var(--bg-tertiary)', borderRadius: '4px', overflow: 'hidden' }}>
              <div style={{ 
                height: '100%', 
                width: `${progress.percent}%`, 
                background: 'linear-gradient(90deg, #3B82F6 0%, #8B5CF6 100%)',
                transition: 'width 0.4s ease-out',
                boxShadow: '0 0 10px rgba(139, 92, 246, 0.5)'
              }} />
            </div>
            <div style={{ textAlign: 'right', marginTop: '6px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              {progress.processed} / {progress.total} rows processed
            </div>
          </div>
        )}

        {/* Error / Success Feedback */}
        {error && (
          <div style={{
            padding: '12px 16px',
            borderRadius: '10px',
            background: 'rgba(239, 68, 68, 0.12)',
            border: '1px solid rgba(239, 68, 68, 0.3)',
            color: '#EF4444',
            fontSize: '0.85rem',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            marginBottom: '20px'
          }}>
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        {successCount !== null && (
          <div style={{
            padding: '12px 16px',
            borderRadius: '10px',
            background: 'rgba(16, 185, 129, 0.12)',
            border: '1px solid rgba(16, 185, 129, 0.3)',
            color: '#10B981',
            fontSize: '0.85rem',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            marginBottom: '20px'
          }}>
            <CheckCircle2 size={18} />
            <span>Dataset successfully loaded! Processed {successCount} customer records.</span>
          </div>
        )}

        {/* Footer actions */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <button
            type="button"
            onClick={() => datasetService.downloadSampleCSV()}
            className="btn btn-secondary btn-sm"
          >
            <Download size={14} /> Download Sample CSV Template
          </button>

          <button
            type="button"
            onClick={onClose}
            className="btn btn-secondary btn-sm"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};
