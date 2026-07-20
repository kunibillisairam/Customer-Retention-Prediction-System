import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Search, Moon, Sun, Bell, MessageSquare, Menu, ShieldCheck } from 'lucide-react';
import { NotificationPanel, NotificationItem } from '../ui/NotificationPanel';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  toggleSidebar: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ darkMode, setDarkMode, toggleSidebar }) => {
  const navigate = useNavigate();
  const [showNotifications, setShowNotifications] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: 'n1',
      title: 'Critical Churn Alert',
      message: 'Customer Sarah Jenkins (CUST-7012) predicted at 84.6% churn risk.',
      time: '10 mins ago',
      type: 'alert',
      read: false
    },
    {
      id: 'n2',
      title: 'Bulk Evaluation Complete',
      message: 'Batch CSV job #104 processed 250 records successfully.',
      time: '1 hour ago',
      type: 'success',
      read: false
    },
    {
      id: 'n3',
      title: 'Model Retrained',
      message: 'Random Forest model updated with 94.8% test accuracy.',
      time: '3 hours ago',
      type: 'info',
      read: true
    }
  ]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/customers?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  return (
    <header className="sticky top-0 z-30 h-16 glass-panel bg-white/80 dark:bg-dark-card/80 border-b border-slate-200 dark:border-slate-800 px-4 lg:px-8 flex items-center justify-between backdrop-blur-xl">
      {/* Left section: Mobile menu & Search */}
      <div className="flex items-center gap-3 flex-1 max-w-xl">
        <button
          onClick={toggleSidebar}
          className="lg:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          <Menu className="w-5 h-5" />
        </button>

        <form onSubmit={handleSearchSubmit} className="relative w-full max-w-md hidden sm:block">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search customers, predictions, or metrics..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 rounded-xl text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500/50 transition-all"
          />
        </form>
      </div>

      {/* Right controls */}
      <div className="flex items-center gap-2 sm:gap-4 relative">
        {/* Prediction Service Status Badge */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/50 rounded-full text-emerald-700 dark:text-emerald-300 text-[11px] font-semibold">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
          <span>Prediction Service Online</span>
        </div>

        {/* Dark Mode Toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors"
          title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors relative"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white dark:ring-dark-card animate-pulse" />
            )}
          </button>

          <NotificationPanel
            isOpen={showNotifications}
            onClose={() => setShowNotifications(false)}
            notifications={notifications}
            onMarkAllRead={markAllRead}
          />
        </div>

        {/* Messages */}
        <button
          onClick={() => navigate('/contact')}
          className="p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors"
          title="Support & Messages"
        >
          <MessageSquare className="w-4 h-4" />
        </button>

        {/* Profile Avatar */}
        <Link to="/profile" className="flex items-center gap-2 pl-2 border-l border-slate-200 dark:border-slate-800">
          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150"
            alt="User Avatar"
            className="w-8 h-8 rounded-full object-cover ring-2 ring-brand-500/30 hover:ring-brand-500 transition-all"
          />
        </Link>
      </div>
    </header>
  );
};
