import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ShieldCheck, 
  BrainCircuit, 
  BarChart3, 
  Zap, 
  CheckCircle2, 
  ArrowRight, 
  ChevronDown, 
  Users, 
  Lock, 
  Database, 
  Sparkles,
  Play
} from 'lucide-react';
import { motion } from 'framer-motion';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const stats = [
    { label: 'Model Prediction Accuracy', value: '94.8%', change: '+2.4% vs benchmark' },
    { label: 'Annual Revenue Saved', value: '$4.8M+', change: 'across 120+ enterprises' },
    { label: 'Customer Retention Lift', value: '+34%', change: 'average turnaround' },
    { label: 'Predictions Processed', value: '10M+', change: 'real-time inference' }
  ];

  const features = [
    {
      icon: BrainCircuit,
      title: 'Multi-Model ML Engine',
      description: 'Combine Logistic Regression, Decision Trees, Random Forests, and Deep Neural Networks to choose optimal accuracy.'
    },
    {
      icon: BarChart3,
      title: 'Predictive BI Analytics',
      description: 'Interactive ROC curves, confusion matrices, correlation heatmaps, and churn risk segmentation charts.'
    },
    {
      icon: Zap,
      title: 'Real-time Action Plans',
      description: 'Instant automated business recommendations tailored to each high-risk customer profile.'
    },
    {
      icon: Database,
      title: 'Bulk CSV Processing',
      description: 'Upload datasets containing tens of thousands of customer records and receive instant batch churn predictions.'
    },
    {
      icon: Lock,
      title: 'Enterprise Security',
      description: 'Bank-grade 256-bit encryption, role-based access control (RBAC), and RESTful API integration.'
    },
    {
      icon: Users,
      title: 'Customer Directory',
      description: 'Filter, sort, and deep dive into individual customer profiles, churn history, and service packages.'
    }
  ];

  const mlModels = [
    { name: 'Random Forest Classifier', accuracy: '94.8%', speed: '< 15ms', description: 'Recommended default. Excels at non-linear feature interactions and high dimensional tabular data.' },
    { name: 'Neural Network Deep Model', accuracy: '95.2%', speed: '< 28ms', description: 'Deep learning architecture optimized for complex multi-product customer behaviors.' },
    { name: 'Decision Tree Classifier', accuracy: '91.4%', speed: '< 5ms', description: 'Ultra-fast, fully interpretable decision paths for audit compliance.' },
    { name: 'Logistic Regression', accuracy: '89.6%', speed: '< 2ms', description: 'Lightweight linear baseline model for rapid probabilistic predictions.' }
  ];

  const faqs = [
    {
      q: 'How does RetentionIQ predict customer churn?',
      a: 'RetentionIQ analyzes historical customer demographics, tenure, service packages, billing methods, and support interaction patterns using trained machine learning classifiers to output exact churn probabilities and risk levels.'
    },
    {
      q: 'Can RetentionIQ connect to our existing FastAPI / Django / Node backend?',
      a: 'Yes! RetentionIQ includes a modular API service layer. You can easily point `VITE_API_BASE_URL` to your live FastAPI or REST endpoint with zero code changes required.'
    },
    {
      q: 'What data formats are supported for bulk predictions?',
      a: 'RetentionIQ supports standard CSV format containing Telco customer attributes (Contract, Tenure, Monthly Charges, Tech Support, Internet Service, etc.).'
    },
    {
      q: 'Is my data secure on the platform?',
      a: 'All data transmissions use TLS 1.3 encryption, and data is evaluated locally in-memory without persistent storage of sensitive PII unless configured.'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-900 text-white selection:bg-brand-500 selection:text-white">
      {/* Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-panel bg-slate-900/80 border-b border-slate-800 backdrop-blur-xl px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-gradient-to-tr from-brand-600 to-accent-purple text-white shadow-lg shadow-brand-500/30">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <span className="text-xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400">
              RetentionIQ
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-300">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#models" className="hover:text-white transition-colors">ML Engine</a>
            <a href="#workflow" className="hover:text-white transition-colors">Workflow</a>
            <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
          </div>

          <div className="flex items-center gap-3">
            <Link to="/login" className="px-4 py-2 text-sm font-semibold text-slate-300 hover:text-white transition-colors">
              Log In
            </Link>
            <button
              onClick={() => navigate('/dashboard')}
              className="px-5 py-2.5 text-sm font-bold bg-gradient-to-r from-brand-600 to-accent-purple hover:from-brand-500 hover:to-accent-purple rounded-xl shadow-lg shadow-brand-500/25 transition-all hover:scale-105 active:scale-95"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-36 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-hero-pattern opacity-60 pointer-events-none" />
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-400 text-xs font-bold uppercase tracking-widest mb-8"
          >
            <Sparkles className="w-4 h-4" /> Next-Generation Enterprise Retention Intelligence
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white leading-tight"
          >
            Predict Customer Churn <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500">
              Before It Happens.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-lg sm:text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed"
          >
            Harness machine learning models to identify at-risk customers, uncover key churn drivers, and deploy automated retention strategies to maximize customer lifetime value.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <button
              onClick={() => navigate('/dashboard')}
              className="px-8 py-4 text-base font-bold bg-gradient-to-r from-brand-600 via-indigo-600 to-accent-purple hover:from-brand-500 hover:to-accent-purple text-white rounded-2xl shadow-xl shadow-brand-500/30 flex items-center gap-3 transition-all hover:scale-105"
            >
              <span>Get Started Now</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <button
              onClick={() => navigate('/prediction')}
              className="px-8 py-4 text-base font-bold bg-slate-800 hover:bg-slate-700 text-white rounded-2xl border border-slate-700 flex items-center gap-3 transition-all hover:scale-105"
            >
              <Play className="w-5 h-5 text-brand-400 fill-brand-400" />
              <span>Live ML Demo</span>
            </button>
          </motion.div>
        </div>

        {/* Dashboard Preview Teaser Image */}
        <div className="mt-16 max-w-6xl mx-auto relative z-10">
          <div className="rounded-3xl p-3 bg-gradient-to-b from-slate-700/50 to-slate-900/50 border border-slate-700/60 shadow-2xl backdrop-blur-xl overflow-hidden">
            <div className="bg-slate-950 rounded-2xl p-6 border border-slate-800/80">
              <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500" />
                  <div className="w-3 h-3 rounded-full bg-amber-500" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span className="text-xs font-mono text-slate-500 ml-3">retention-iq.internal.analytics</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-400">
                  <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span> Live Analytics Engine</span>
                </div>
              </div>

              {/* Sample Teaser Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                <div className="p-5 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-xs text-slate-400">Retention Health Score</span>
                  <div className="text-3xl font-extrabold text-emerald-400 mt-2">73.4%</div>
                  <span className="text-[11px] text-emerald-500/80 mt-1 block">↑ 3.2% from previous quarter</span>
                </div>
                <div className="p-5 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-xs text-slate-400">Churn Probability Index</span>
                  <div className="text-3xl font-extrabold text-rose-400 mt-2">26.6%</div>
                  <span className="text-[11px] text-rose-500/80 mt-1 block">↓ 1.8% reduction in high risk</span>
                </div>
                <div className="p-5 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-xs text-slate-400">ML Model Accuracy</span>
                  <div className="text-3xl font-extrabold text-brand-400 mt-2">94.8%</div>
                  <span className="text-[11px] text-slate-400 mt-1 block">Evaluated on 7,043 Telco records</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 border-y border-slate-800 bg-slate-950/60">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((item, idx) => (
            <div key={idx} className="p-4">
              <div className="text-4xl font-black tracking-tight text-white gradient-text">{item.value}</div>
              <div className="text-sm font-semibold text-slate-300 mt-1">{item.label}</div>
              <div className="text-xs text-slate-500 mt-1">{item.change}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Built for Modern Enterprise SaaS
          </h2>
          <p className="mt-4 text-slate-400 text-base sm:text-lg">
            Everything your Customer Success and Executive teams need to combat customer attrition with precision.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feat, idx) => (
            <div
              key={idx}
              className="p-8 rounded-3xl bg-slate-800/40 border border-slate-700/60 hover:border-brand-500/50 hover:bg-slate-800/70 transition-all duration-300 group"
            >
              <div className="p-3.5 rounded-2xl bg-brand-500/10 text-brand-400 w-fit group-hover:bg-brand-500 group-hover:text-white transition-colors">
                <feat.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mt-6">{feat.title}</h3>
              <p className="mt-3 text-sm text-slate-400 leading-relaxed">{feat.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ML Models Section */}
      <section id="models" className="py-20 px-6 bg-slate-950 border-y border-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-400">Machine Learning Core</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
              4 Battle-Tested Predictive Algorithms
            </h2>
            <p className="mt-4 text-slate-400">Choose the ML model that fits your company's latency and interpretability needs.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {mlModels.map((m, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-bold text-white">{m.name}</h3>
                    <span className="px-3 py-1 rounded-full bg-brand-500/10 text-brand-400 font-bold text-xs">
                      {m.accuracy} Accuracy
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">{m.description}</p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-500">
                  <span>Inference Latency: <strong className="text-slate-300">{m.speed}</strong></span>
                  <span className="text-emerald-400 font-medium flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Production Ready
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 px-6 max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-white">Frequently Asked Questions</h2>
          <p className="mt-3 text-slate-400">Everything you need to know about the RetentionIQ platform.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-slate-800/40 border border-slate-700/60 overflow-hidden"
            >
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full p-6 text-left font-bold text-white flex items-center justify-between"
              >
                <span>{faq.q}</span>
                <ChevronDown className={`w-5 h-5 transition-transform ${openFaq === idx ? 'rotate-180 text-brand-400' : 'text-slate-400'}`} />
              </button>
              {openFaq === idx && (
                <div className="px-6 pb-6 text-sm text-slate-400 leading-relaxed border-t border-slate-700/40 pt-4">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-20 px-6 text-center border-t border-slate-800 bg-gradient-to-b from-slate-900 to-black">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-5xl font-black text-white">Ready to Reduce Customer Churn?</h2>
          <p className="mt-4 text-slate-400">Launch the interactive analytics dashboard now and test predictions in seconds.</p>
          <div className="mt-8 flex justify-center gap-4">
            <button
              onClick={() => navigate('/dashboard')}
              className="px-8 py-4 text-base font-bold bg-gradient-to-r from-brand-600 to-accent-purple hover:from-brand-500 hover:to-accent-purple text-white rounded-2xl shadow-xl shadow-brand-500/30 transition-all hover:scale-105"
            >
              Launch Dashboard
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
