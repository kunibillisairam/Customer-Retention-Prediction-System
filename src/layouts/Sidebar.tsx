import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  UserPlus, 
  Zap, 
  BarChart3, 
  Cpu, 
  FileText, 
  Bell, 
  Settings, 
  Info, 
  HelpCircle, 
  ChevronLeft, 
  ChevronRight,
  ShieldCheck,
  Home
} from 'lucide-react';

interface SidebarProps {
  isCollapsed: boolean;
  onToggle: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isCollapsed, onToggle }) => {
  const navItems = [
    { label: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
    { label: 'Customers', path: '/customers', icon: <Users size={20} /> },
    { label: 'Add Customer', path: '/customers/add', icon: <UserPlus size={20} /> },
    { label: 'Prediction', path: '/prediction', icon: <Zap size={20} />, highlight: true },
    { label: 'Analytics', path: '/analytics', icon: <BarChart3 size={20} /> },
    { label: 'ML Models', path: '/models', icon: <Cpu size={20} /> },
    { label: 'Reports', path: '/reports', icon: <FileText size={20} /> },
    { label: 'Notifications', path: '/notifications', icon: <Bell size={20} /> },
    { label: 'Settings', path: '/settings', icon: <Settings size={20} /> },
    { label: 'About', path: '/about', icon: <Info size={20} /> },
    { label: 'Help & Docs', path: '/help', icon: <HelpCircle size={20} /> },
    { label: 'Home Page', path: '/', icon: <Home size={20} /> },
  ];

  return (
    <aside style={{
      width: isCollapsed ? '78px' : '260px',
      height: '100vh',
      position: 'sticky',
      top: 0,
      background: 'var(--bg-secondary)',
      borderRight: '1px solid var(--border-color)',
      display: 'flex',
      flexDirection: 'column',
      transition: 'width 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      zIndex: 100
    }}>
      {/* Brand Header */}
      <div style={{
        height: '70px',
        padding: isCollapsed ? '0 16px' : '0 20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: isCollapsed ? 'center' : 'space-between',
        borderBottom: '1px solid var(--border-color)'
      }}>
        {!isCollapsed && (
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              background: 'var(--primary-glow)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(99, 102, 241, 0.3)'
            }}>
              <ShieldCheck size={22} color="#FFF" />
            </div>
            <div>
              <h2 style={{ fontSize: '0.95rem', fontWeight: 800, letterSpacing: '-0.01em', color: 'var(--text-main)', margin: 0 }}>RetainAI</h2>
              <span style={{ fontSize: '0.7rem', color: 'var(--primary)', fontWeight: 600 }}>Enterprise Churn ML</span>
            </div>
          </Link>
        )}

        {isCollapsed && (
          <Link to="/" style={{ textDecoration: 'none' }}>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              background: 'var(--primary-glow)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <ShieldCheck size={22} color="#FFF" />
            </div>
          </Link>
        )}

        <button
          onClick={onToggle}
          style={{
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid var(--border-color)',
            borderRadius: '8px',
            color: 'var(--text-muted)',
            cursor: 'pointer',
            padding: '4px',
            display: 'flex',
            alignItems: 'center'
          }}
        >
          {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      {/* Navigation Links */}
      <nav style={{ flex: 1, padding: '16px 12px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '4px' }}>
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={true}
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''} ${item.highlight ? 'highlight' : ''}`}
            style={{
              padding: isCollapsed ? '12px' : '10px 14px',
              justifyContent: isCollapsed ? 'center' : 'flex-start'
            }}
          >
            {item.icon}
            {!isCollapsed && <span>{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Footer System Status */}
      {!isCollapsed && (
        <div style={{ padding: '16px 20px', borderTop: '1px solid var(--border-color)', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10B981' }}></span>
            <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>FastAPI Engine Ready</span>
          </div>
          <span>v2.4 &bull; Random Forest Active</span>
        </div>
      )}
    </aside>
  );
};
