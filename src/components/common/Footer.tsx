import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-auto py-6 px-4 lg:px-8 border-t border-slate-200/80 dark:border-slate-800/80 text-xs text-slate-500 dark:text-slate-400">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-brand-600 dark:text-brand-400" />
          <span className="font-semibold text-slate-700 dark:text-slate-300">RetentionIQ Platform</span>
          <span>&copy; {new Date().getFullYear()} All rights reserved.</span>
        </div>

        <div className="flex items-center gap-6">
          <Link to="/about" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">About</Link>
          <Link to="/contact" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Support</Link>
          <Link to="/settings" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">API Docs</Link>
          <span className="flex items-center gap-1 text-slate-400">
            Powered by React + FastAPI
          </span>
        </div>
      </div>
    </footer>
  );
};
