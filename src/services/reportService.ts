import apiClient from './api';
import { ReportItem } from '../types';

export const MOCK_REPORTS: ReportItem[] = [
  {
    id: 'REP-2025-02',
    title: 'Monthly Churn Risk Summary - Feb 2025',
    type: 'Monthly Summary',
    generatedDate: '2025-02-01',
    fileSize: '4.2 MB',
    recordCount: 1240,
    downloadUrl: '#'
  },
  {
    id: 'REP-2025-01',
    title: 'Q1 Enterprise Retention Audit Report',
    type: 'Retention Performance',
    generatedDate: '2025-01-15',
    fileSize: '12.8 MB',
    recordCount: 4500,
    downloadUrl: '#'
  },
  {
    id: 'REP-2024-12',
    title: 'Random Forest Model Diagnostic & Drift Report',
    type: 'Model Diagnostic',
    generatedDate: '2024-12-30',
    fileSize: '1.9 MB',
    recordCount: 890,
    downloadUrl: '#'
  },
  {
    id: 'REP-2024-11',
    title: 'High-Risk Customer Prevention Campaign Analysis',
    type: 'Prediction Report',
    generatedDate: '2024-11-20',
    fileSize: '6.4 MB',
    recordCount: 2100,
    downloadUrl: '#'
  }
];

export const reportService = {
  async getReports(): Promise<ReportItem[]> {
    try {
      const response = await apiClient.get('/reports');
      return response.data;
    } catch {
      return MOCK_REPORTS;
    }
  },

  async generateReport(type: string): Promise<ReportItem> {
    try {
      const response = await apiClient.post('/reports/generate', { type });
      return response.data;
    } catch {
      const newReport: ReportItem = {
        id: `REP-${Math.floor(1000 + Math.random() * 9000)}`,
        title: `${type} - Generated ${new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}`,
        type: type as any,
        generatedDate: new Date().toISOString().split('T')[0],
        fileSize: `${(2 + Math.random() * 5).toFixed(1)} MB`,
        recordCount: Math.floor(500 + Math.random() * 2000),
        downloadUrl: '#'
      };
      MOCK_REPORTS.unshift(newReport);
      return newReport;
    }
  }
};
