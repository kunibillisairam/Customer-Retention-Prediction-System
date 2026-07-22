import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Search, 
  Filter, 
  UserPlus, 
  Eye, 
  Zap, 
  Trash2, 
  Download, 
  ChevronLeft, 
  ChevronRight
} from 'lucide-react';
import { RiskBadge } from '../../components/ui/RiskBadge';
import { customerService } from '../../services/customerService';
import { Customer } from '../../types';
import { Toast } from '../../components/ui/Toast';
import { DatasetEmptyState } from '../../components/common/DatasetEmptyState';
import { DatasetUploadModal } from '../../components/common/DatasetUploadModal';

export const CustomerListPage: React.FC = () => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [planFilter, setPlanFilter] = useState('All');
  const [contractFilter, setContractFilter] = useState('All');
  const [riskFilter, setRiskFilter] = useState('All');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const navigate = useNavigate();

  // Pagination State for Instant UI Performance
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(25);

  const loadCustomers = () => {
    customerService.getCustomers({
      search: searchTerm,
      plan: planFilter,
      contract: contractFilter,
      risk: riskFilter
    }).then(list => {
      setCustomers(list);
      setCurrentPage(1);
    });
  };

  useEffect(() => {
    loadCustomers();
    const handleUpdate = () => loadCustomers();
    window.addEventListener('dataset-updated', handleUpdate);
    return () => window.removeEventListener('dataset-updated', handleUpdate);
  }, [searchTerm, planFilter, contractFilter, riskFilter]);

  const handleDelete = async (e: React.MouseEvent, id: string, name: string) => {
    e.stopPropagation();
    if (confirm(`Are you sure you want to delete customer ${name} (${id})?`)) {
      await customerService.deleteCustomer(id);
      setToastMessage(`Deleted customer ${name}`);
      loadCustomers();
    }
  };

  const handlePredict = (e: React.MouseEvent, customer: Customer) => {
    e.stopPropagation();
    navigate('/prediction', { state: { customer } });
  };

  // Compute Paginated Customer Slice
  const totalPages = Math.ceil(customers.length / pageSize) || 1;
  const startIndex = (currentPage - 1) * pageSize;
  const paginatedCustomers = customers.slice(startIndex, startIndex + pageSize);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', position: 'relative' }}>
      {/* Header & Primary Actions */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Customer Directory & Account Risk</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Showing {customers.length} total customer accounts
          </p>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <button className="btn btn-secondary" onClick={() => setIsUploadOpen(true)}>
            <Download size={16} /> Upload Dataset (CSV)
          </button>
          <button className="btn btn-primary" onClick={() => navigate('/customers/add')}>
            <UserPlus size={16} /> Add New Customer
          </button>
        </div>
      </div>

      {(customers.length === 0 && !searchTerm && planFilter === 'All' && contractFilter === 'All' && riskFilter === 'All') ? (
        <DatasetEmptyState onOpenUpload={() => setIsUploadOpen(true)} />
      ) : (
        <>
          {/* Search & Advanced Filters Bar */}
          <div className="glass-panel" style={{ padding: '20px', display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center' }}>
            <div style={{ flex: 1, minWidth: '260px', position: 'relative' }}>
              <Search size={18} color="var(--text-muted)" style={{ position: 'absolute', top: '12px', left: '14px' }} />
              <input
                type="text"
                className="form-input"
                style={{ width: '100%', paddingLeft: '40px' }}
                placeholder="Search by customer name, email, or ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                <Filter size={16} /> Filters:
              </div>

              <select className="form-select" value={planFilter} onChange={(e) => setPlanFilter(e.target.value)}>
                <option value="All">All Plans</option>
                <option value="Basic">Basic</option>
                <option value="Standard">Standard</option>
                <option value="Premium">Premium</option>
                <option value="Enterprise">Enterprise</option>
              </select>

              <select className="form-select" value={contractFilter} onChange={(e) => setContractFilter(e.target.value)}>
                <option value="All">All Contracts</option>
                <option value="Month-to-Month">Month-to-Month</option>
                <option value="One Year">One Year</option>
                <option value="Two Year">Two Year</option>
              </select>

              <select className="form-select" value={riskFilter} onChange={(e) => setRiskFilter(e.target.value)}>
                <option value="All">All Risk Levels</option>
                <option value="HIGH">HIGH Risk</option>
                <option value="MEDIUM">MEDIUM Risk</option>
                <option value="LOW">LOW Risk</option>
              </select>
            </div>
          </div>

          {/* Customer Data Table */}
          <div className="glass-panel" style={{ padding: '24px' }}>
            <div className="custom-table-container">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Customer ID</th>
                    <th>Customer Name</th>
                    <th>Subscription Plan</th>
                    <th>Contract</th>
                    <th>Monthly Charge</th>
                    <th>Status</th>
                    <th>Risk Level</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedCustomers.map((c) => (
                    <tr key={c.id} onClick={() => navigate(`/customers/${c.id}`)} style={{ cursor: 'pointer' }}>
                      <td style={{ fontFamily: 'monospace', fontWeight: 700, color: '#818CF8' }}>{c.id}</td>
                      <td>
                        <div>
                          <span style={{ fontWeight: 700, display: 'block', color: '#F9FAFB' }}>{c.name}</span>
                          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{c.email}</span>
                        </div>
                      </td>
                      <td>{c.subscriptionPlan}</td>
                      <td>{c.contractType}</td>
                      <td style={{ fontWeight: 700 }}>${c.monthlyCharges}</td>
                      <td>
                        <span style={{
                          padding: '2px 8px',
                          borderRadius: '6px',
                          fontSize: '0.75rem',
                          fontWeight: 600,
                          background: c.status === 'Active' ? 'rgba(16, 185, 129, 0.12)' : 'rgba(239, 68, 68, 0.12)',
                          color: c.status === 'Active' ? '#10B981' : '#EF4444'
                        }}>
                          {c.status}
                        </span>
                      </td>
                      <td><RiskBadge level={c.riskLevel} /></td>
                      <td style={{ textAlign: 'right' }}>
                        <div style={{ display: 'inline-flex', gap: '6px' }} onClick={(e) => e.stopPropagation()}>
                          <button
                            title="View Profile"
                            onClick={() => navigate(`/customers/${c.id}`)}
                            style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', borderRadius: '6px', padding: '6px', color: '#818CF8', cursor: 'pointer' }}
                          >
                            <Eye size={15} />
                          </button>
                          <button
                            title="Run ML Churn Prediction"
                            onClick={(e) => handlePredict(e, c)}
                            style={{ background: 'rgba(245, 158, 11, 0.15)', border: '1px solid rgba(245, 158, 11, 0.3)', borderRadius: '6px', padding: '6px', color: '#FDE047', cursor: 'pointer' }}
                          >
                            <Zap size={15} />
                          </button>
                          <button
                            title="Delete Customer"
                            onClick={(e) => handleDelete(e, c.id, c.name)}
                            style={{ background: 'rgba(239, 68, 68, 0.15)', border: '1px solid rgba(239, 68, 68, 0.3)', borderRadius: '6px', padding: '6px', color: '#FCA5A5', cursor: 'pointer' }}
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination Controls */}
            {customers.length > 0 && (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '20px', flexWrap: 'wrap', gap: '12px' }}>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  Showing {startIndex + 1} to {Math.min(startIndex + pageSize, customers.length)} of {customers.length} entries
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem' }}>
                    <span>Rows per page:</span>
                    <select
                      className="form-select"
                      value={pageSize}
                      onChange={(e) => {
                        setPageSize(Number(e.target.value));
                        setCurrentPage(1);
                      }}
                      style={{ padding: '4px 8px' }}
                    >
                      <option value={25}>25</option>
                      <option value={50}>50</option>
                      <option value={100}>100</option>
                    </select>
                  </div>

                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button
                      className="btn btn-secondary btn-sm"
                      disabled={currentPage === 1}
                      onClick={() => setCurrentPage(p => Math.max(p - 1, 1))}
                    >
                      <ChevronLeft size={16} /> Prev
                    </button>
                    <span style={{ display: 'flex', alignItems: 'center', padding: '0 8px', fontSize: '0.85rem', fontWeight: 600 }}>
                      Page {currentPage} of {totalPages}
                    </span>
                    <button
                      className="btn btn-secondary btn-sm"
                      disabled={currentPage >= totalPages}
                      onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))}
                    >
                      Next <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </>
      )}

      {/* Floating Add Customer Button */}
      <button
        onClick={() => navigate('/customers/add')}
        style={{
          position: 'fixed',
          bottom: '32px',
          right: '32px',
          width: '56px',
          height: '56px',
          borderRadius: '50%',
          background: 'var(--primary-glow)',
          border: 'none',
          color: '#FFF',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 10px 25px rgba(99, 102, 241, 0.5)',
          cursor: 'pointer',
          zIndex: 80
        }}
        title="Add Customer"
      >
        <UserPlus size={24} />
      </button>

      {toastMessage && <Toast message={toastMessage} onClose={() => setToastMessage(null)} />}
      <DatasetUploadModal isOpen={isUploadOpen} onClose={() => setIsUploadOpen(false)} />
    </div>
  );
};
