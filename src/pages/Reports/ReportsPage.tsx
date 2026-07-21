import React, { useEffect, useState } from 'react';
import { FileText, Download, FileSpreadsheet, Plus, CheckCircle2 } from 'lucide-react';
import { reportService } from '../../services/reportService';
import { datasetService } from '../../services/datasetService';
import { ReportItem } from '../../types';
import { Toast } from '../../components/ui/Toast';
import { DatasetEmptyState } from '../../components/common/DatasetEmptyState';
import { DatasetUploadModal } from '../../components/common/DatasetUploadModal';

export const ReportsPage: React.FC = () => {
  const [reports, setReports] = useState<ReportItem[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [hasData, setHasData] = useState<boolean>(() => datasetService.hasDataset());
  const [isUploadOpen, setIsUploadOpen] = useState(false);

  const loadReports = () => {
    setHasData(datasetService.hasDataset());
    if (datasetService.hasDataset()) {
      reportService.getReports().then(setReports);
    } else {
      setReports([]);
    }
  };

  useEffect(() => {
    loadReports();
    const handleUpdate = () => loadReports();
    window.addEventListener('dataset-updated', handleUpdate);
    return () => window.removeEventListener('dataset-updated', handleUpdate);
  }, []);

  const handleGenerate = async (type: string) => {
    const r = await reportService.generateReport(type);
    setReports([r, ...reports]);
    setToastMessage(`Generated report: ${r.title}`);
  };

  const handleDownload = (title: string, format: 'PDF' | 'Excel') => {
    setToastMessage(`Downloading ${title} in ${format} format...`);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Retention & Diagnostic Reports</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Export PDF & Excel reports for executive presentations and compliance audits</p>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <button onClick={() => handleGenerate('Monthly Summary')} className="btn btn-secondary" disabled={!hasData}>
            <Plus size={16} /> Generate Summary Report
          </button>
          <button onClick={() => handleGenerate('Prediction Report')} className="btn btn-primary" disabled={!hasData}>
            <FileText size={16} /> Generate Prediction Audit
          </button>
        </div>
      </div>

      {!hasData ? (
        <DatasetEmptyState onOpenUpload={() => setIsUploadOpen(true)} />
      ) : (
        <>
          {/* Reports List */}
      <div className="glass-panel" style={{ padding: '24px' }}>
        <div className="custom-table-container">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Report Title</th>
                <th>Category</th>
                <th>Generated Date</th>
                <th>File Size</th>
                <th>Records</th>
                <th style={{ textAlign: 'right' }}>Download Options</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((r) => (
                <tr key={r.id}>
                  <td style={{ fontWeight: 700, color: '#F9FAFB' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <FileText size={18} color="#818CF8" />
                      {r.title}
                    </div>
                  </td>
                  <td>
                    <span style={{ padding: '2px 8px', borderRadius: '6px', fontSize: '0.75rem', background: 'rgba(99, 102, 241, 0.12)', color: '#818CF8', fontWeight: 600 }}>
                      {r.type}
                    </span>
                  </td>
                  <td>{r.generatedDate}</td>
                  <td>{r.fileSize}</td>
                  <td style={{ fontWeight: 600 }}>{r.recordCount} Accounts</td>
                  <td style={{ textAlign: 'right' }}>
                    <div style={{ display: 'inline-flex', gap: '8px' }}>
                      <button
                        onClick={() => handleDownload(r.title, 'PDF')}
                        className="btn btn-secondary btn-sm"
                        style={{ color: '#FCA5A5' }}
                      >
                        <Download size={14} /> PDF
                      </button>
                      <button
                        onClick={() => handleDownload(r.title, 'Excel')}
                        className="btn btn-secondary btn-sm"
                        style={{ color: '#6EE7B7' }}
                      >
                        <FileSpreadsheet size={14} /> Excel
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
        </>
      )}

      {toastMessage && <Toast message={toastMessage} onClose={() => setToastMessage(null)} />}
      <DatasetUploadModal isOpen={isUploadOpen} onClose={() => setIsUploadOpen(false)} />
    </div>
  );
};
