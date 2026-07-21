import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from './layouts/MainLayout';
import { LandingPage } from './pages/Landing/LandingPage';
import { LoginPage } from './pages/Login/LoginPage';
import { DashboardPage } from './pages/Dashboard/DashboardPage';
import { CustomerListPage } from './pages/Customers/CustomerListPage';
import { AddCustomerPage } from './pages/Customers/AddCustomerPage';
import { CustomerDetailsPage } from './pages/Customers/CustomerDetailsPage';
import { PredictionPage } from './pages/Prediction/PredictionPage';
import { AnalyticsPage } from './pages/Analytics/AnalyticsPage';
import { MlModelsPage } from './pages/MlModels/MlModelsPage';
import { ReportsPage } from './pages/Reports/ReportsPage';
import { NotificationsPage } from './pages/Notifications/NotificationsPage';
import { SettingsPage } from './pages/Settings/SettingsPage';
import { AboutPage } from './pages/About/AboutPage';
import { HelpPage } from './pages/Help/HelpPage';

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
        {/* Public Landing & Auth */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />

        {/* Authenticated Main App Routes */}
        <Route path="/dashboard" element={<MainLayout><DashboardPage /></MainLayout>} />
        <Route path="/customers" element={<MainLayout><CustomerListPage /></MainLayout>} />
        <Route path="/customers/add" element={<MainLayout><AddCustomerPage /></MainLayout>} />
        <Route path="/customers/:id" element={<MainLayout><CustomerDetailsPage /></MainLayout>} />
        <Route path="/prediction" element={<MainLayout><PredictionPage /></MainLayout>} />
        <Route path="/analytics" element={<MainLayout><AnalyticsPage /></MainLayout>} />
        <Route path="/models" element={<MainLayout><MlModelsPage /></MainLayout>} />
        <Route path="/reports" element={<MainLayout><ReportsPage /></MainLayout>} />
        <Route path="/notifications" element={<MainLayout><NotificationsPage /></MainLayout>} />
        <Route path="/settings" element={<MainLayout><SettingsPage /></MainLayout>} />
        <Route path="/about" element={<MainLayout><AboutPage /></MainLayout>} />
        <Route path="/help" element={<MainLayout><HelpPage /></MainLayout>} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
