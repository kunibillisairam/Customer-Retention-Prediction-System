import React, { useEffect, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from './layouts/MainLayout';
import { LandingPage } from './pages/Landing/LandingPage';
import { LoginPage } from './pages/Login/LoginPage';

// Lazy-loaded pages for performance optimization
const DashboardPage = React.lazy(() => import('./pages/Dashboard/DashboardPage').then(module => ({ default: module.DashboardPage })));
const CustomerListPage = React.lazy(() => import('./pages/Customers/CustomerListPage').then(module => ({ default: module.CustomerListPage })));
const AddCustomerPage = React.lazy(() => import('./pages/Customers/AddCustomerPage').then(module => ({ default: module.AddCustomerPage })));
const CustomerDetailsPage = React.lazy(() => import('./pages/Customers/CustomerDetailsPage').then(module => ({ default: module.CustomerDetailsPage })));
const PredictionPage = React.lazy(() => import('./pages/Prediction/PredictionPage').then(module => ({ default: module.PredictionPage })));
const AnalyticsPage = React.lazy(() => import('./pages/Analytics/AnalyticsPage').then(module => ({ default: module.AnalyticsPage })));
const MlModelsPage = React.lazy(() => import('./pages/MlModels/MlModelsPage').then(module => ({ default: module.MlModelsPage })));
const ReportsPage = React.lazy(() => import('./pages/Reports/ReportsPage').then(module => ({ default: module.ReportsPage })));
const NotificationsPage = React.lazy(() => import('./pages/Notifications/NotificationsPage').then(module => ({ default: module.NotificationsPage })));
const SettingsPage = React.lazy(() => import('./pages/Settings/SettingsPage').then(module => ({ default: module.SettingsPage })));
const AboutPage = React.lazy(() => import('./pages/About/AboutPage').then(module => ({ default: module.AboutPage })));
const HelpPage = React.lazy(() => import('./pages/Help/HelpPage').then(module => ({ default: module.HelpPage })));

// A simple loading fallback for lazy-loaded routes
const PageLoader = () => (
  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', minHeight: '50vh' }}>
    <div className="spinner" style={{ width: '40px', height: '40px', border: '4px solid rgba(99, 102, 241, 0.2)', borderTop: '4px solid #6366F1', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
    <style>
      {`
        @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
      `}
    </style>
  </div>
);

export default function App() {
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      document.body.classList.remove('light-theme');
    } else {
      document.body.classList.add('light-theme');
    }
  }, []);

  return (
    <Router>
      <Routes>
        {/* Public Landing & Auth (Eagerly loaded for fast first paint) */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />

        {/* Authenticated Main App Routes (Lazy loaded for optimized bundle size) */}
        <Route path="/dashboard" element={<MainLayout><Suspense fallback={<PageLoader />}><DashboardPage /></Suspense></MainLayout>} />
        <Route path="/customers" element={<MainLayout><Suspense fallback={<PageLoader />}><CustomerListPage /></Suspense></MainLayout>} />
        <Route path="/customers/add" element={<MainLayout><Suspense fallback={<PageLoader />}><AddCustomerPage /></Suspense></MainLayout>} />
        <Route path="/customers/:id" element={<MainLayout><Suspense fallback={<PageLoader />}><CustomerDetailsPage /></Suspense></MainLayout>} />
        <Route path="/prediction" element={<MainLayout><Suspense fallback={<PageLoader />}><PredictionPage /></Suspense></MainLayout>} />
        <Route path="/analytics" element={<MainLayout><Suspense fallback={<PageLoader />}><AnalyticsPage /></Suspense></MainLayout>} />
        <Route path="/models" element={<MainLayout><Suspense fallback={<PageLoader />}><MlModelsPage /></Suspense></MainLayout>} />
        <Route path="/reports" element={<MainLayout><Suspense fallback={<PageLoader />}><ReportsPage /></Suspense></MainLayout>} />
        <Route path="/notifications" element={<MainLayout><Suspense fallback={<PageLoader />}><NotificationsPage /></Suspense></MainLayout>} />
        <Route path="/settings" element={<MainLayout><Suspense fallback={<PageLoader />}><SettingsPage /></Suspense></MainLayout>} />
        <Route path="/about" element={<MainLayout><Suspense fallback={<PageLoader />}><AboutPage /></Suspense></MainLayout>} />
        <Route path="/help" element={<MainLayout><Suspense fallback={<PageLoader />}><HelpPage /></Suspense></MainLayout>} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
