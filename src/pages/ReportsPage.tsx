import React, { useEffect, useState } from 'react';
import { FileSpreadsheet, Download, Printer, Filter, CheckCircle2, FileText } from 'lucide-react';
import { Card, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { reportService } from '../services/api';
import { ReportItem } from '../types';

export const ReportsPage: React.FC = () => {
  const [reports, setReports] = useState<ReportItem[]>([]);

  useEffect(() => {
    reportService.getReports().then(res => setReports(res));
  }, []);

  const handleDownload = (report: ReportItem) => {
    alert(`Downloading ${report.title} (${report.format})...`);
  };

  const handleGenerateNew = () => {
    const newRep: ReportItem = {
      id: `REP-2026-00${reports.length + 1}`,
      title: 'Real-Time Risk Audit & Action Brief',
      type: 'Risk Audit',
      generatedDate: new Date().toISOString().substring(0, 10),
      fileSize: '1.2 MB',
      format: 'PDF',
      downloadUrl: '#'
    };
    setReports([newRep, ...reports]);
  };

  return (
    <div className="space-y-8 p-4 lg:p-8">
      {/* Title Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Automated Retention Reports
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Generate, schedule, and export executive PDF briefs, Excel spreadsheets, and CSV risk audits.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" onClick={() => window.print()} icon={<Printer className="w-4 h-4" />}>
            Print Page
          </Button>
          <Button variant="gradient" size="sm" onClick={handleGenerateNew} icon={<FileSpreadsheet className="w-4 h-4" />}>
            Generate New Report
          </Button>
        </div>
      </div>

      {/* Reports Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card glow="blue">
          <CardHeader title="Executive Summary" subtitle="Q2 Risk & Retention Brief" icon={<FileText className="w-5 h-5 text-brand-500" />} />
          <p className="text-xs text-slate-500 dark:text-slate-400">Comprehensive overview of monthly churn shifts, net revenue saved, and top risk factors.</p>
          <Button variant="secondary" size="sm" className="w-full mt-4" onClick={() => handleDownload(reports[0])} icon={<Download className="w-4 h-4" />}>
            Download PDF Report
          </Button>
        </Card>

        <Card glow="purple">
          <CardHeader title="Model ROC Benchmark" subtitle="Validation & SHAP Audit" icon={<FileSpreadsheet className="w-5 h-5 text-accent-purple" />} />
          <p className="text-xs text-slate-500 dark:text-slate-400">Detailed feature importance weights, confusion matrix breakdown, and ROC curve datasets.</p>
          <Button variant="secondary" size="sm" className="w-full mt-4" onClick={() => handleDownload(reports[1])} icon={<Download className="w-4 h-4" />}>
            Download Excel Spreadsheet
          </Button>
        </Card>

        <Card>
          <CardHeader title="High-Risk Contact Sheet" subtitle="Actionable Interventions" icon={<FileText className="w-5 h-5 text-rose-500" />} />
          <p className="text-xs text-slate-500 dark:text-slate-400">Direct contact list of critical churn risk customers with auto-generated discount offers.</p>
          <Button variant="secondary" size="sm" className="w-full mt-4" onClick={() => handleDownload(reports[2])} icon={<Download className="w-4 h-4" />}>
            Download CSV Export
          </Button>
        </Card>
      </div>

      {/* Report History Table */}
      <Card hoverEffect={false}>
        <CardHeader title="Report Archive History" subtitle="Generated documents available for team download" />

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100/70 dark:bg-slate-800/50 text-slate-500 uppercase tracking-wider font-semibold border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="p-3.5">Report Title</th>
                <th className="p-3.5">Type</th>
                <th className="p-3.5">Date Generated</th>
                <th className="p-3.5">File Size</th>
                <th className="p-3.5">Format</th>
                <th className="p-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {reports.map((rep) => (
                <tr key={rep.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                  <td className="p-3.5 font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <FileText className="w-4 h-4 text-brand-500 shrink-0" />
                    <span>{rep.title}</span>
                  </td>
                  <td className="p-3.5 font-medium text-slate-700 dark:text-slate-300">{rep.type}</td>
                  <td className="p-3.5 font-medium text-slate-700 dark:text-slate-300">{rep.generatedDate}</td>
                  <td className="p-3.5 font-mono text-slate-500">{rep.fileSize}</td>
                  <td className="p-3.5 font-bold text-brand-600 dark:text-brand-400">{rep.format}</td>
                  <td className="p-3.5 text-right">
                    <Button variant="outline" size="sm" onClick={() => handleDownload(rep)} icon={<Download className="w-3.5 h-3.5" />}>
                      Download
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
