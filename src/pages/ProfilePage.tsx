import React, { useState } from 'react';
import { User, Mail, Building, ShieldCheck, Clock, Download, Save } from 'lucide-react';
import { Card, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { defaultProfile } from '../services/mockData';
import { UserProfile } from '../types';

export const ProfilePage: React.FC = () => {
  const [profile, setProfile] = useState<UserProfile>(defaultProfile);
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <div className="space-y-8 p-4 lg:p-8 max-w-5xl mx-auto">
      {/* Header Banner */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
          User Account Profile
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          Manage your personal credentials, enterprise organization membership, and prediction history.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Side: Avatar Card */}
        <Card className="flex flex-col items-center text-center p-6">
          <img
            src={profile.avatarUrl}
            alt={profile.fullName}
            className="w-24 h-24 rounded-full object-cover ring-4 ring-brand-500/30 shadow-xl mb-4"
          />
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">{profile.fullName}</h3>
          <p className="text-xs text-brand-600 dark:text-brand-400 font-semibold">{profile.role}</p>
          <p className="text-xs text-slate-400 mt-1">{profile.organization}</p>

          <div className="mt-6 w-full pt-4 border-t border-slate-100 dark:border-slate-800 text-xs space-y-2 text-slate-500 dark:text-slate-400">
            <div className="flex justify-between">
              <span>Member Since:</span>
              <strong className="text-slate-900 dark:text-white">{profile.joinedDate}</strong>
            </div>
            <div className="flex justify-between">
              <span>2FA Authentication:</span>
              <strong className="text-emerald-500">Enabled</strong>
            </div>
          </div>
        </Card>

        {/* Right Side: Edit Form (2 cols) */}
        <Card className="lg:col-span-2" hoverEffect={false}>
          <CardHeader title="Edit Personal Information" subtitle="Update your profile contact details" icon={<User className="w-5 h-5 text-brand-500" />} />

          <form onSubmit={handleSave} className="space-y-4 text-xs">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
              <input
                type="text"
                value={profile.fullName}
                onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Email Address</label>
                <input
                  type="email"
                  value={profile.email}
                  onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Organization</label>
                <input
                  type="text"
                  value={profile.organization}
                  onChange={(e) => setProfile({ ...profile, organization: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Bio / Role Description</label>
              <textarea
                rows={3}
                value={profile.bio}
                onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>

            <div className="pt-4 flex items-center justify-between">
              {isSaved && <span className="text-emerald-500 font-bold">Profile changes saved successfully!</span>}
              <Button type="submit" variant="gradient" size="md" icon={<Save className="w-4 h-4" />}>
                Save Profile Changes
              </Button>
            </div>
          </form>
        </Card>
      </div>

      {/* Activity Timeline */}
      <Card hoverEffect={false}>
        <CardHeader title="Recent Activity Timeline" subtitle="System events and session logs" icon={<Clock className="w-5 h-5 text-accent-indigo" />} />

        <div className="space-y-3 text-xs">
          {[
            { event: 'Logged in from IP 192.168.1.104', time: '10 minutes ago' },
            { event: 'Executed Bulk Prediction job #104 (250 records)', time: '1 hour ago' },
            { event: 'Downloaded Executive Churn Summary Report (PDF)', time: '3 hours ago' },
            { event: 'Updated Random Forest model hyperparameters in Settings', time: 'Yesterday' }
          ].map((act, idx) => (
            <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
              <span className="font-semibold text-slate-800 dark:text-slate-200">{act.event}</span>
              <span className="text-slate-400">{act.time}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
