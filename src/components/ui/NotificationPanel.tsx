import React from 'react';
import { Bell, AlertTriangle, CheckCircle, Info, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  type: 'alert' | 'success' | 'info';
  read: boolean;
}

interface NotificationPanelProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: NotificationItem[];
  onMarkAllRead: () => void;
}

export const NotificationPanel: React.FC<NotificationPanelProps> = ({
  isOpen,
  onClose,
  notifications,
  onMarkAllRead
}) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 10, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 10, scale: 0.95 }}
        className="absolute right-0 top-14 w-80 sm:w-96 glass-panel bg-white/95 dark:bg-dark-card/95 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-4 z-50 backdrop-blur-xl"
      >
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800 mb-3">
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4 text-brand-600 dark:text-brand-400" />
            <h4 className="font-bold text-slate-900 dark:text-white text-sm">Notifications</h4>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={onMarkAllRead}
              className="text-xs text-brand-600 dark:text-brand-400 hover:underline font-medium"
            >
              Mark all read
            </button>
            <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
          {notifications.length === 0 ? (
            <p className="text-xs text-slate-500 text-center py-6">No notifications</p>
          ) : (
            notifications.map((item) => (
              <div
                key={item.id}
                className={`p-3 rounded-xl transition-colors flex items-start gap-3 text-xs ${
                  item.read ? 'bg-slate-50/50 dark:bg-slate-900/40 opacity-70' : 'bg-brand-50/60 dark:bg-brand-950/40 border border-brand-100 dark:border-brand-900/50'
                }`}
              >
                {item.type === 'alert' && <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />}
                {item.type === 'success' && <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />}
                {item.type === 'info' && <Info className="w-4 h-4 text-brand-500 shrink-0 mt-0.5" />}
                <div className="flex-1">
                  <p className="font-semibold text-slate-900 dark:text-white">{item.title}</p>
                  <p className="text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">{item.message}</p>
                  <span className="text-[10px] text-slate-400 mt-1 block">{item.time}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
