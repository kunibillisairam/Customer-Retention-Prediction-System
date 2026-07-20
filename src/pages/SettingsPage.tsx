import React, { useState } from 'react';
import { Settings, Shield, Bell, Globe, Server, Cpu, Save, CheckCircle2 } from 'lucide-react';
import { Card, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { defaultSettings } from '../services/mockData';
import { AppSettings } from '../types';

interface SettingsPageProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({ darkMode, setDarkMode }) => {
  const [settings, setSettings] = useState<AppSettings>(defaultSettings);
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <div className="space-y-8 p-4 lg:p-8 max-w-5xl mx-auto">
      {/* Title Banner */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
          System & Model Settings
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          Configure API endpoints, default ML classifiers, notification thresholds, and security preferences.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Section 1: FastAPI & Model Settings */}
        <Card glow="blue">
          <CardHeader
            title="FastAPI & Machine Learning Engine"
            subtitle="Connect your FastAPI backend server and default prediction model"
            icon={<Server className="w-5 h-5 text-brand-500" />}
          />

          <div className="space-y-4 text-xs">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">FastAPI Backend Endpoint URL</label>
              <input
                type="text"
                value={settings.apiBaseUrl}
                onChange={(e) => setSettings({ ...settings, apiBaseUrl: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                placeholder="http://localhost:8000/api/v1"
              />
              <span className="text-[11px] text-slate-400 mt-1 block">
                Points client requests to your live FastAPI backend service.
              </span>
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Primary Prediction Model Algorithm</label>
              <select
                value={settings.selectedModel}
                onChange={(e) => setSettings({ ...settings, selectedModel: e.target.value as any })}
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
              >
                <option value="Random Forest">Random Forest Classifier (Default - 94.8% Accuracy)</option>
                <option value="Neural Network">Neural Network Deep Classifier (95.2% Accuracy)</option>
                <option value="Decision Tree">Decision Tree Classifier (91.4% Accuracy)</option>
                <option value="Logistic Regression">Logistic Regression Classifier (89.6% Accuracy)</option>
              </select>
            </div>
          </div>
        </Card>

        {/* Section 2: Notifications & Alerts */}
        <Card>
          <CardHeader
            title="Notifications & High Risk Thresholds"
            subtitle="Configure automated alert triggers"
            icon={<Bell className="w-5 h-5 text-accent-indigo" />}
          />

          <div className="space-y-4 text-xs">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-bold text-slate-900 dark:text-white">Email High Risk Notifications</p>
                <p className="text-slate-400">Receive instant email when a customer churn score exceeds threshold.</p>
              </div>
              <input
                type="checkbox"
                checked={settings.notifications.emailAlerts}
                onChange={(e) => setSettings({
                  ...settings,
                  notifications: { ...settings.notifications, emailAlerts: e.target.checked }
                })}
                className="w-4 h-4 rounded text-brand-600 focus:ring-brand-500"
              />
            </div>

            <div>
              <div className="flex justify-between font-bold text-slate-700 dark:text-slate-300 mb-1">
                <span>Critical Risk Threshold Score</span>
                <span className="text-brand-600 dark:text-brand-400">{settings.notifications.highRiskThreshold}%</span>
              </div>
              <input
                type="range"
                min="50"
                max="95"
                value={settings.notifications.highRiskThreshold}
                onChange={(e) => setSettings({
                  ...settings,
                  notifications: { ...settings.notifications, highRiskThreshold: parseInt(e.target.value) }
                })}
                className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-brand-600"
              />
            </div>
          </div>
        </Card>

        {/* Section 3: Theme & Security */}
        <Card>
          <CardHeader
            title="Appearance & Security"
            subtitle="Theme modes and session management"
            icon={<Shield className="w-5 h-5 text-accent-purple" />}
          />

          <div className="space-y-4 text-xs">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-bold text-slate-900 dark:text-white">Interface Theme Mode</p>
                <p className="text-slate-400">Toggle between dark mode and light mode glassmorphism themes.</p>
              </div>
              <button
                type="button"
                onClick={() => setDarkMode(!darkMode)}
                className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700"
              >
                {darkMode ? 'Dark Mode Active' : 'Light Mode Active'}
              </button>
            </div>
          </div>
        </Card>

        <div className="flex items-center justify-between pt-4">
          {isSaved && <span className="text-emerald-500 font-bold text-xs flex items-center gap-1"><CheckCircle2 className="w-4 h-4" /> Settings updated successfully!</span>}
          <Button type="submit" variant="gradient" size="lg" icon={<Save className="w-4 h-4" />}>
            Save All Settings
          </Button>
        </div>
      </form>
    </div>
  );
};
