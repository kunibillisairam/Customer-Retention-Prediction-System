import React, { useState, useEffect } from 'react';
import { Search, Bell, Sun, Moon, User as UserIcon, LogOut, Upload, FileSpreadsheet, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { datasetService } from '../services/datasetService';

interface NavbarProps {
  onOpenSearch: () => void;
  onOpenNotifications: () => void;
  onOpenUploadModal: () => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenSearch,
  onOpenNotifications,
  onOpenUploadModal,
  isDarkMode,
  onToggleTheme
}) => {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [datasetCount, setDatasetCount] = useState<number>(() => datasetService.getDataset().length);
  const navigate = useNavigate();

  useEffect(() => {
    const handleUpdate = (e: any) => {
      const customers = e.detail || datasetService.getDataset();
      setDatasetCount(customers.length);
    };

    window.addEventListener('dataset-updated', handleUpdate);
    return () => window.removeEventListener('dataset-updated', handleUpdate);
  }, []);

  return (
    <header style={{
      height: '70px',
      padding: '0 32px',
      background: 'var(--bg-secondary)',
      borderBottom: '1px solid var(--border-color)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      position: 'sticky',
      top: 0,
      zIndex: 90
    }}>
      {/* Global Search Bar Trigger */}
      <button
        onClick={onOpenSearch}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          background: 'rgba(0, 0, 0, 0.25)',
          border: '1px solid var(--border-color)',
          borderRadius: '10px',
          padding: '8px 18px',
          color: 'var(--text-muted)',
          fontSize: '0.88rem',
          cursor: 'pointer',
          width: '320px',
          transition: 'var(--transition-fast)'
        }}
      >
        <Search size={16} color="var(--text-muted)" />
        <span>Search customers, predictions...</span>
        <kbd style={{
          marginLeft: 'auto',
          fontSize: '0.7rem',
          background: 'rgba(255, 255, 255, 0.08)',
          padding: '2px 6px',
          borderRadius: '4px',
          color: 'var(--text-muted)'
        }}>Ctrl K</kbd>
      </button>

      {/* Right Controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        {/* Upload Dataset Action */}
        <button
          onClick={onOpenUploadModal}
          className="btn btn-primary btn-sm"
          style={{ fontSize: '0.82rem', padding: '8px 14px' }}
        >
          <Upload size={15} /> Upload Dataset
        </button>

        {datasetCount > 0 && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(59, 130, 246, 0.12)',
            border: '1px solid rgba(59, 130, 246, 0.25)',
            padding: '6px 12px',
            borderRadius: '8px',
            fontSize: '0.78rem',
            fontWeight: 700,
            color: '#1D4ED8'
          }}>
            <FileSpreadsheet size={14} />
            <span>{datasetCount} Records</span>
            <button
              onClick={() => datasetService.clearDataset()}
              title="Clear Dataset"
              style={{
                background: 'transparent',
                border: 'none',
                color: '#EF4444',
                cursor: 'pointer',
                padding: '2px',
                display: 'flex',
                alignItems: 'center'
              }}
            >
              <Trash2 size={13} />
            </button>
          </div>
        )}

        {/* Dark/Light Mode Toggle */}
        <button
          onClick={onToggleTheme}
          title="Toggle Dark/Light Mode"
          style={{
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid var(--border-color)',
            borderRadius: '10px',
            width: '40px',
            height: '40px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--text-main)',
            cursor: 'pointer'
          }}
        >
          {isDarkMode ? <Sun size={18} color="#FDE047" /> : <Moon size={18} color="#6366F1" />}
        </button>

        {/* Notifications Trigger */}
        <button
          onClick={onOpenNotifications}
          title="Notifications"
          style={{
            position: 'relative',
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid var(--border-color)',
            borderRadius: '10px',
            width: '40px',
            height: '40px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--text-main)',
            cursor: 'pointer'
          }}
        >
          <Bell size={18} />
          <span style={{
            position: 'absolute',
            top: '6px',
            right: '6px',
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            background: '#EF4444',
            boxShadow: '0 0 8px #EF4444'
          }}></span>
        </button>

        {/* User Profile Dropdown */}
        <div style={{ position: 'relative' }}>
          <div
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              cursor: 'pointer',
              padding: '4px 8px',
              borderRadius: '10px',
              background: showProfileMenu ? 'rgba(255, 255, 255, 0.05)' : 'transparent'
            }}
          >
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #6366F1, #D946EF)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFF',
              fontWeight: 700,
              fontSize: '0.85rem'
            }}>
              SA
            </div>
            <div style={{ textTransform: 'none', textAlign: 'left' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 700, display: 'block', color: 'var(--text-main)' }}>Sai Ram</span>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Retention Lead</span>
            </div>
          </div>

          {showProfileMenu && (
            <div style={{
              position: 'absolute',
              top: '50px',
              right: 0,
              width: '200px',
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-color)',
              borderRadius: '12px',
              padding: '8px',
              boxShadow: 'var(--glass-shadow)',
              zIndex: 100
            }}>
              <button
                onClick={() => { navigate('/settings'); setShowProfileMenu(false); }}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px 12px',
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--text-main)',
                  fontSize: '0.85rem',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  textAlign: 'left'
                }}
              >
                <UserIcon size={16} /> Profile & Settings
              </button>
              <button
                onClick={() => { navigate('/login'); setShowProfileMenu(false); }}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px 12px',
                  background: 'transparent',
                  border: 'none',
                  color: '#EF4444',
                  fontSize: '0.85rem',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  textAlign: 'left'
                }}
              >
                <LogOut size={16} /> Log Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
