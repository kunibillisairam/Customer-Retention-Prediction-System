import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Search, Filter, ArrowUpDown, Eye, UserPlus, FileSpreadsheet, ShieldAlert, Sparkles } from 'lucide-react';
import { Card, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { RiskBadge, StatusBadge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { customerService } from '../services/api';
import { Customer } from '../types';

export const CustomerManagementPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const queryFromUrl = searchParams.get('search') || '';

  const [customers, setCustomers] = useState<Customer[]>([]);
  const [searchTerm, setSearchTerm] = useState(queryFromUrl);
  const [selectedContract, setSelectedContract] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);

  useEffect(() => {
    customerService.getCustomers().then(res => setCustomers(res));
  }, []);

  const filteredCustomers = customers.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          c.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          c.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          c.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesContract = selectedContract === 'All' || c.inputs.contract === selectedContract;
    const matchesStatus = selectedStatus === 'All' || c.status === selectedStatus;
    return matchesSearch && matchesContract && matchesStatus;
  });

  return (
    <div className="space-y-8 p-4 lg:p-8">
      {/* Title Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Customer Directory & Retention Management
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Search, filter, and inspect individual enterprise customer retention scores.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" icon={<FileSpreadsheet className="w-4 h-4" />}>
            Export Directory
          </Button>
          <Button variant="gradient" size="sm" onClick={() => navigate('/prediction')} icon={<UserPlus className="w-4 h-4" />}>
            Evaluate Customer
          </Button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <Card hoverEffect={false}>
        <div className="flex flex-col md:flex-row items-center gap-4">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search by name, email, company, or ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-slate-400 shrink-0" />
              <select
                value={selectedContract}
                onChange={(e) => setSelectedContract(e.target.value)}
                className="px-3 py-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200"
              >
                <option value="All">All Contracts</option>
                <option value="Month-to-month">Month-to-month</option>
                <option value="One year">One year</option>
                <option value="Two year">Two year</option>
              </select>
            </div>

            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200"
            >
              <option value="All">All Statuses</option>
              <option value="Active">Active</option>
              <option value="At Risk">At Risk</option>
              <option value="Retained">Retained</option>
              <option value="Churned">Churned</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Directory Table */}
      <Card hoverEffect={false}>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100/70 dark:bg-slate-800/50 text-slate-500 uppercase tracking-wider font-semibold border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="p-3.5">Customer</th>
                <th className="p-3.5">Company</th>
                <th className="p-3.5">Tenure</th>
                <th className="p-3.5">Contract</th>
                <th className="p-3.5">Monthly</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5">Risk Level</th>
                <th className="p-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredCustomers.map((cust) => (
                <tr key={cust.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                  <td className="p-3.5">
                    <div className="flex items-center gap-3">
                      <img src={cust.avatar} alt="" className="w-9 h-9 rounded-full object-cover ring-2 ring-brand-500/20" />
                      <div>
                        <p className="font-bold text-slate-900 dark:text-white">{cust.name}</p>
                        <p className="text-[11px] text-slate-400">{cust.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-3.5 font-medium text-slate-700 dark:text-slate-300">{cust.company}</td>
                  <td className="p-3.5 font-medium text-slate-700 dark:text-slate-300">{cust.inputs.tenure} mos</td>
                  <td className="p-3.5 font-medium text-slate-700 dark:text-slate-300">{cust.inputs.contract}</td>
                  <td className="p-3.5 font-bold text-slate-900 dark:text-white">${cust.inputs.monthlyCharges.toFixed(2)}</td>
                  <td className="p-3.5"><StatusBadge status={cust.status} /></td>
                  <td className="p-3.5">
                    {cust.lastPrediction ? <RiskBadge level={cust.lastPrediction.riskLevel} /> : '-'}
                  </td>
                  <td className="p-3.5 text-right space-x-2">
                    <Button variant="ghost" size="sm" onClick={() => setSelectedCustomer(cust)} icon={<Eye className="w-3.5 h-3.5" />}>
                      Details
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => navigate('/prediction', { state: { customerInput: cust.inputs } })}>
                      Re-Score
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Customer Detail Drawer Modal */}
      {selectedCustomer && (
        <Modal
          isOpen={!!selectedCustomer}
          onClose={() => setSelectedCustomer(null)}
          title={`Customer File: ${selectedCustomer.name}`}
        >
          <div className="space-y-4 text-xs">
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
              <img src={selectedCustomer.avatar} alt="" className="w-12 h-12 rounded-full object-cover" />
              <div>
                <h4 className="text-base font-bold text-slate-900 dark:text-white">{selectedCustomer.name}</h4>
                <p className="text-slate-400">{selectedCustomer.email} &bull; {selectedCustomer.company}</p>
                <div className="flex items-center gap-2 mt-2">
                  <StatusBadge status={selectedCustomer.status} />
                  {selectedCustomer.lastPrediction && <RiskBadge level={selectedCustomer.lastPrediction.riskLevel} />}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
              <div><span className="text-slate-400">Tenure:</span> <strong className="text-slate-900 dark:text-white">{selectedCustomer.inputs.tenure} Months</strong></div>
              <div><span className="text-slate-400">Contract:</span> <strong className="text-slate-900 dark:text-white">{selectedCustomer.inputs.contract}</strong></div>
              <div><span className="text-slate-400">Internet:</span> <strong className="text-slate-900 dark:text-white">{selectedCustomer.inputs.internetService}</strong></div>
              <div><span className="text-slate-400">Monthly Charges:</span> <strong className="text-slate-900 dark:text-white">${selectedCustomer.inputs.monthlyCharges.toFixed(2)}</strong></div>
            </div>

            {selectedCustomer.lastPrediction && (
              <div className="p-4 rounded-2xl bg-brand-50/50 dark:bg-brand-950/40 border border-brand-200 dark:border-brand-900/50 space-y-2">
                <h5 className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-brand-500" />
                  Latest Churn Assessment ({selectedCustomer.lastPrediction.churnProbability}% Churn Risk)
                </h5>
                <ul className="list-disc list-inside text-slate-600 dark:text-slate-300 space-y-1">
                  {selectedCustomer.lastPrediction.businessRecommendations.map((rec, i) => (
                    <li key={i}>{rec}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="pt-4 flex justify-end gap-2">
              <Button variant="secondary" size="sm" onClick={() => setSelectedCustomer(null)}>Close</Button>
              <Button
                variant="gradient"
                size="sm"
                onClick={() => {
                  const cust = selectedCustomer;
                  setSelectedCustomer(null);
                  navigate('/prediction', { state: { customerInput: cust.inputs } });
                }}
              >
                Evaluate in Prediction Form
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
