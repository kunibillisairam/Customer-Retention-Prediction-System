import React from 'react';
import { Info, BrainCircuit, Database, Code2, Rocket, Award, Users, CheckCircle2 } from 'lucide-react';
import { Card, CardHeader } from '../components/ui/Card';

export const AboutPage: React.FC = () => {
  const pipelineSteps = [
    { step: '01', title: 'Data Ingestion', desc: 'Accepts 19 Telco feature attributes via web forms, CSV uploads, or REST API payloads.' },
    { step: '02', title: 'Preprocessing & Encoding', desc: 'Standardizes numerical tenure/charges, encodes categorical contract types, and scales features using Scikit-learn.' },
    { step: '03', title: 'Multi-Model Inference', desc: 'Evaluates inputs across Random Forest, Neural Networks, Decision Trees, and Logistic Regression.' },
    { step: '04', title: 'Risk Score & Action Plan', desc: 'Generates churn probability gauge percentage and automated business recommendations.' }
  ];

  const mlModelsList = [
    { name: 'Random Forest', acc: '94.8%', desc: 'Default production model. Combines multiple decision trees to minimize variance and handle complex feature interactions.' },
    { name: 'Neural Network', acc: '95.2%', desc: 'Deep learning architecture for multi-product subscription embeddings and high-dimensional telemetry patterns.' },
    { name: 'Decision Tree', acc: '91.4%', desc: 'Transparent rule-based decision paths providing high speed and compliance interpretability.' },
    { name: 'Logistic Regression', acc: '89.6%', desc: 'Fast baseline linear classifier providing probabilistic odds ratios for feature attributes.' }
  ];

  const teamMembers = [
    { name: 'Alex Vance', role: 'Lead Retention Officer', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150' },
    { name: 'Dr. Marcus Thorne', role: 'Chief Machine Learning Architect', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150' },
    { name: 'Sophia Lin', role: 'VP Customer Engineering', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150' }
  ];

  return (
    <div className="space-y-8 p-4 lg:p-8 max-w-5xl mx-auto">
      {/* Title Banner */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
          About RetentionIQ Platform
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          Enterprise Customer Churn & Retention Intelligence Architecture.
        </p>
      </div>

      {/* Project Overview & Objectives */}
      <Card glow="blue" hoverEffect={false}>
        <CardHeader title="Project Overview & Objectives" icon={<Info className="w-5 h-5 text-brand-500" />} />
        <div className="space-y-3 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
          <p>
            <strong>RetentionIQ</strong> is a state-of-the-art enterprise SaaS platform built to solve the single largest threat to recurring SaaS revenue: <strong>Customer Attrition</strong>. By deploying high-accuracy machine learning classifiers directly onto customer demographic and subscription telemetry data, RetentionIQ provides executive teams with proactive warnings before customer accounts churn.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
              <strong className="text-slate-900 dark:text-white block mb-1">Primary Objective</strong>
              Identify churn propensity early and deliver actionable business recommendations to maximize Customer Lifetime Value (CLV).
            </div>
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
              <strong className="text-slate-900 dark:text-white block mb-1">Enterprise Precision</strong>
              Benchmark 4 distinct machine learning algorithms with automated ROC AUC and SHAP feature importance scoring.
            </div>
          </div>
        </div>
      </Card>

      {/* Dataset Information */}
      <Card hoverEffect={false}>
        <CardHeader title="Dataset Information" icon={<Database className="w-5 h-5 text-accent-purple" />} />
        <div className="text-xs text-slate-600 dark:text-slate-300 space-y-2">
          <p>
            Trained and evaluated on the benchmark <strong>IBM Telco Customer Churn Dataset</strong> containing <strong>7,043 customer records</strong> across 19 feature parameters including Contract Type, Internet Service, Tech Support, Tenure, Monthly Charges, and Payment Methods.
          </p>
        </div>
      </Card>

      {/* Machine Learning Pipeline */}
      <Card hoverEffect={false}>
        <CardHeader title="Machine Learning End-to-End Pipeline" subtitle="Data ingestion & scoring workflow" icon={<BrainCircuit className="w-5 h-5 text-accent-indigo" />} />

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-2">
          {pipelineSteps.map((s) => (
            <div key={s.step} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs">
              <span className="text-lg font-black text-brand-600 dark:text-brand-400">{s.step}</span>
              <h4 className="font-bold text-slate-900 dark:text-white mt-1">{s.title}</h4>
              <p className="text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Machine Learning Models */}
      <Card hoverEffect={false}>
        <CardHeader title="Evaluated Machine Learning Models" icon={<Award className="w-5 h-5 text-amber-500" />} />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          {mlModelsList.map((m) => (
            <div key={m.name} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-1">
              <div className="flex justify-between items-center font-bold text-slate-900 dark:text-white">
                <span>{m.name}</span>
                <span className="text-brand-600 dark:text-brand-400 font-mono">{m.acc} Accuracy</span>
              </div>
              <p className="text-slate-500 dark:text-slate-400 text-[11px] leading-relaxed">{m.desc}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Technology Stack */}
      <Card hoverEffect={false}>
        <CardHeader title="Technology Stack" icon={<Code2 className="w-5 h-5 text-emerald-500" />} />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
            <h4 className="font-bold text-brand-600 dark:text-brand-400 mb-2">Frontend Stack</h4>
            <ul className="space-y-1 text-slate-600 dark:text-slate-300">
              <li>&bull; React 18</li>
              <li>&bull; TypeScript</li>
              <li>&bull; Tailwind CSS</li>
              <li>&bull; Recharts & Framer Motion</li>
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
            <h4 className="font-bold text-indigo-600 dark:text-indigo-400 mb-2">Backend Architecture</h4>
            <ul className="space-y-1 text-slate-600 dark:text-slate-300">
              <li>&bull; FastAPI REST Server</li>
              <li>&bull; Python 3.11 Async Engine</li>
              <li>&bull; OpenAPI / Swagger Spec</li>
              <li>&bull; Pydantic Data Validation</li>
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
            <h4 className="font-bold text-purple-600 dark:text-purple-400 mb-2">Machine Learning & Analytics</h4>
            <ul className="space-y-1 text-slate-600 dark:text-slate-300">
              <li>&bull; Python</li>
              <li>&bull; Scikit-learn</li>
              <li>&bull; RStudio Data Exploratory</li>
              <li>&bull; Pandas & NumPy Pipeline</li>
            </ul>
          </div>
        </div>
      </Card>

      {/* Future Enhancements */}
      <Card hoverEffect={false}>
        <CardHeader title="Future Scope & Roadmap" icon={<Rocket className="w-5 h-5 text-brand-500" />} />
        <div className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
          <div className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
            <span>Automated CRM Webhook Integration (Salesforce & HubSpot sync).</span>
          </div>
          <div className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
            <span>Real-time Streaming Telemetry Ingestion via Apache Kafka.</span>
          </div>
          <div className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
            <span>LLM-driven automated personalized retention email generation.</span>
          </div>
        </div>
      </Card>
    </div>
  );
};
