import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, LayoutDashboard } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

export const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-dark-bg flex items-center justify-center p-4">
      <Card className="max-w-md w-full text-center p-8">
        <div className="p-4 rounded-full bg-rose-50 dark:bg-rose-950/50 text-rose-500 w-fit mx-auto mb-4">
          <AlertTriangle className="w-10 h-10" />
        </div>
        <h1 className="text-4xl font-black text-slate-900 dark:text-white">404</h1>
        <h2 className="text-lg font-bold text-slate-700 dark:text-slate-200 mt-2">Page Not Found</h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
          The requested page route does not exist or has been moved within the RetentionAI platform.
        </p>

        <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
          <Button variant="outline" size="sm" onClick={() => navigate(-1)} icon={<ArrowLeft className="w-4 h-4" />}>
            Go Back
          </Button>
          <Button variant="gradient" size="sm" onClick={() => navigate('/dashboard')} icon={<LayoutDashboard className="w-4 h-4" />}>
            Return to Dashboard
          </Button>
        </div>
      </Card>
    </div>
  );
};
