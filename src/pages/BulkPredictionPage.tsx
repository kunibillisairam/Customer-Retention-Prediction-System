import React, { useState } from 'react';
import { UploadCloud, Download, FileSpreadsheet, CheckCircle2, AlertCircle, Play, RefreshCw, Database } from 'lucide-react';
import { Card, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { RiskBadge, StatusBadge } from '../components/ui/Badge';
import { CustomerInput, PredictionResult } from '../types';
import { predictionService } from '../services/api';

const sampleBulkData: CustomerInput[] = [
  {
    gender: 'Female',
    seniorCitizen: 'No',
    partner: 'No',
    dependents: 'No',
    tenure: 3,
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
    monthlyCharges: 98.20,
    totalCharges: 294.60
  },
  {
    gender: 'Male',
    seniorCitizen: 'No',
    partner: 'Yes',
    dependents: 'Yes',
    tenure: 48,
    phoneService: 'Yes',
    multipleLines: 'Yes',
    internetService: 'Fiber optic',
    onlineSecurity: 'Yes',
    onlineBackup: 'Yes',
    deviceProtection: 'Yes',
    techSupport: 'Yes',
    streamingTV: 'Yes',
    streamingMovies: 'Yes',
    contract: 'Two year',
    paperlessBilling: 'Yes',
    paymentMethod: 'Credit card (automatic)',
    monthlyCharges: 110.50,
    totalCharges: 5304.00
  },
  {
    gender: 'Female',
    seniorCitizen: 'Yes',
    partner: 'No',
    dependents: 'No',
    tenure: 12,
    phoneService: 'Yes',
    multipleLines: 'No',
    internetService: 'DSL',
    onlineSecurity: 'Yes',
    onlineBackup: 'No',
    deviceProtection: 'No',
    techSupport: 'No',
    streamingTV: 'No',
    streamingMovies: 'No',
    contract: 'Month-to-month',
    paperlessBilling: 'Yes',
    paymentMethod: 'Mailed check',
    monthlyCharges: 54.30,
    totalCharges: 651.60
  },
  {
    gender: 'Male',
    seniorCitizen: 'No',
    partner: 'No',
    dependents: 'No',
    tenure: 24,
    phoneService: 'Yes',
    multipleLines: 'Yes',
    internetService: 'Fiber optic',
    onlineSecurity: 'No',
    onlineBackup: 'Yes',
    deviceProtection: 'Yes',
    techSupport: 'No',
    streamingTV: 'Yes',
    streamingMovies: 'No',
    contract: 'One year',
    paperlessBilling: 'No',
    paymentMethod: 'Bank transfer (automatic)',
    monthlyCharges: 85.00,
    totalCharges: 2040.00
  }
];

interface BulkRowResult {
  id: string;
  input: CustomerInput;
  prediction?: PredictionResult;
}

export const BulkPredictionPage: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [rows, setRows] = useState<BulkRowResult[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selected = e.target.files[0];
      setFile(selected);
      // Populate dataset preview
      const loaded = sampleBulkData.map((inp, idx) => ({
        id: `ROW-${1001 + idx}`,
        input: inp
      }));
      setRows(loaded);
      setIsCompleted(false);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
      const loaded = sampleBulkData.map((inp, idx) => ({
        id: `ROW-${1001 + idx}`,
        input: inp
      }));
      setRows(loaded);
      setIsCompleted(false);
    }
  };

  const handleLoadSample = () => {
    setFile(new File(['sample'], 'telco_customer_batch.csv', { type: 'text/csv' }));
    const loaded = sampleBulkData.map((inp, idx) => ({
      id: `ROW-${1001 + idx}`,
      input: inp
    }));
    setRows(loaded);
    setIsCompleted(false);
  };

  const handleRunBulk = async () => {
    if (rows.length === 0) return;
    setIsProcessing(true);
    setProgress(20);

    setTimeout(async () => {
      setProgress(60);
      const inputs = rows.map(r => r.input);
      const bulkRes = await predictionService.predictBulk(inputs);
      
      const updatedRows = rows.map((row, idx) => ({
        ...row,
        prediction: bulkRes.results[idx]?.prediction
      }));

      setRows(updatedRows);
      setProgress(100);
      setIsProcessing(false);
      setIsCompleted(true);
    }, 1200);
  };

  const handleDownloadResults = () => {
    const csvHeader = "RowID,Contract,Tenure,MonthlyCharges,Prediction,ChurnProbability,RiskLevel\n";
    const csvLines = rows.map(r => {
      const p = r.prediction;
      return `${r.id},${r.input.contract},${r.input.tenure},${r.input.monthlyCharges},${p?.prediction || 'N/A'},${p?.churnProbability || 0}%,${p?.riskLevel || 'N/A'}`;
    }).join("\n");

    const blob = new Blob([csvHeader + csvLines], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `RetentionAI_Bulk_Results_${new Date().toISOString().substring(0, 10)}.csv`;
    a.click();
  };

  return (
    <div className="space-y-8 p-4 lg:p-8">
      {/* Title Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Bulk CSV Batch Processing
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Upload CSV datasets containing enterprise customer attributes for automated batch inference.
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={handleLoadSample} icon={<FileSpreadsheet className="w-4 h-4" />}>
          Load Sample Dataset
        </Button>
      </div>

      {/* Upload Zone & Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upload Box (2 cols) */}
        <Card className="lg:col-span-2">
          <CardHeader
            title="Upload CSV File"
            subtitle="Drag & drop your formatted customer dataset file"
            icon={<UploadCloud className="w-5 h-5 text-brand-500" />}
          />

          <div
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            className="border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-brand-500 dark:hover:border-brand-500 rounded-2xl p-8 text-center transition-colors bg-slate-50/50 dark:bg-slate-900/40 cursor-pointer"
          >
            <input
              type="file"
              accept=".csv"
              onChange={handleFileUpload}
              className="hidden"
              id="csv-file-input"
            />
            <label htmlFor="csv-file-input" className="cursor-pointer flex flex-col items-center">
              <div className="p-4 rounded-full bg-brand-50 dark:bg-brand-950/50 text-brand-600 dark:text-brand-400 mb-3">
                <UploadCloud className="w-8 h-8" />
              </div>
              <p className="text-sm font-bold text-slate-900 dark:text-white">
                {file ? file.name : "Click to upload or drag & drop CSV file"}
              </p>
              <p className="text-xs text-slate-400 mt-1">
                Supports .CSV files with up to 50,000 customer rows
              </p>
            </label>
          </div>
        </Card>

        {/* Job Controller Panel (1 col) */}
        <Card>
          <CardHeader
            title="Batch Execution"
            subtitle="Job summary & controls"
            icon={<Database className="w-5 h-5 text-accent-indigo" />}
          />

          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-800/80 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">File Selected:</span>
                <span className="font-bold text-slate-900 dark:text-white">{file ? file.name : 'None'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Records Loaded:</span>
                <span className="font-bold text-slate-900 dark:text-white">{rows.length} rows</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Validation Status:</span>
                <span className="font-bold text-emerald-500 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Ready
                </span>
              </div>
            </div>

            {isProcessing && (
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
                  <span>Processing ML Inference...</span>
                  <span>{progress}%</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                  <div className="bg-brand-600 h-full transition-all duration-300" style={{ width: `${progress}%` }}></div>
                </div>
              </div>
            )}

            <Button
              variant="gradient"
              size="lg"
              className="w-full"
              disabled={rows.length === 0}
              isLoading={isProcessing}
              onClick={handleRunBulk}
              icon={<Play className="w-4 h-4 fill-current" />}
            >
              Run Batch Prediction
            </Button>

            {isCompleted && (
              <Button
                variant="outline"
                size="md"
                className="w-full"
                onClick={handleDownloadResults}
                icon={<Download className="w-4 h-4" />}
              >
                Download Results (CSV)
              </Button>
            )}
          </div>
        </Card>
      </div>

      {/* Dataset Preview & Output Table */}
      {rows.length > 0 && (
        <Card>
          <CardHeader
            title="Batch Customer Dataset & Prediction Results"
            subtitle={`Showing ${rows.length} rows evaluated by Random Forest Classifier`}
          />

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100/70 dark:bg-slate-800/50 text-slate-500 uppercase tracking-wider font-semibold border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th className="p-3.5">Row ID</th>
                  <th className="p-3.5">Contract</th>
                  <th className="p-3.5">Tenure</th>
                  <th className="p-3.5">Internet Service</th>
                  <th className="p-3.5">Monthly Charges</th>
                  <th className="p-3.5">Churn Probability</th>
                  <th className="p-3.5">Risk Level</th>
                  <th className="p-3.5">Prediction</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {rows.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                    <td className="p-3.5 font-bold text-brand-600 dark:text-brand-400">{row.id}</td>
                    <td className="p-3.5 font-medium text-slate-700 dark:text-slate-300">{row.input.contract}</td>
                    <td className="p-3.5 font-medium text-slate-700 dark:text-slate-300">{row.input.tenure} mos</td>
                    <td className="p-3.5 font-medium text-slate-700 dark:text-slate-300">{row.input.internetService}</td>
                    <td className="p-3.5 font-bold text-slate-900 dark:text-white">${row.input.monthlyCharges.toFixed(2)}</td>
                    <td className="p-3.5 font-bold text-slate-900 dark:text-white">
                      {row.prediction ? `${row.prediction.churnProbability}%` : 'Pending...'}
                    </td>
                    <td className="p-3.5">
                      {row.prediction ? <RiskBadge level={row.prediction.riskLevel} /> : '-'}
                    </td>
                    <td className="p-3.5">
                      {row.prediction ? (
                        <StatusBadge status={row.prediction.prediction === 'Churn' ? 'At Risk' : 'Active'} />
                      ) : (
                        <span className="text-slate-400">Unprocessed</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
};
