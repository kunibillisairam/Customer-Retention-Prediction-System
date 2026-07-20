import { Customer, AnalyticsOverview, ReportItem, UserProfile, AppSettings, ModelComparisonMetrics } from '../types';

export const mockModelComparisonList: ModelComparisonMetrics[] = [
  {
    id: 'M-01',
    name: 'Random Forest',
    accuracy: 94.8,
    precision: 93.4,
    recall: 92.1,
    f1Score: 92.7,
    trainingTimeMs: 1240,
    predictionTimeMs: 14,
    isBestModel: true,
    status: 'Production Ready',
    advantages: [
      'Highest overall accuracy and F1 score on tabular Telco data.',
      'Handles non-linear relationships and feature interactions robustly.',
      'Resistant to overfitting through ensemble voting.'
    ],
    disadvantages: [
      'Slightly higher prediction latency than single Decision Trees.',
      'Requires larger memory footprint for tree ensemble storing.'
    ],
    rocData: [
      { fpr: 0, tpr: 0 },
      { fpr: 0.05, tpr: 0.42 },
      { fpr: 0.10, tpr: 0.68 },
      { fpr: 0.18, tpr: 0.84 },
      { fpr: 0.28, tpr: 0.91 },
      { fpr: 0.45, tpr: 0.96 },
      { fpr: 0.70, tpr: 0.99 },
      { fpr: 1.0, tpr: 1.0 }
    ],
    confusionMatrix: { tp: 1620, fp: 312, tn: 4862, fn: 249 }
  },
  {
    id: 'M-02',
    name: 'Neural Network',
    accuracy: 95.2,
    precision: 92.8,
    recall: 93.6,
    f1Score: 93.2,
    trainingTimeMs: 4850,
    predictionTimeMs: 28,
    isBestModel: false,
    status: 'Production Ready',
    advantages: [
      'Top raw accuracy for complex multi-product subscriptions.',
      'Learns deep representation embeddings automatically.'
    ],
    disadvantages: [
      'Black-box architecture makes feature attribution harder.',
      'Longer training cycles and higher CPU/GPU overhead.'
    ],
    rocData: [
      { fpr: 0, tpr: 0 },
      { fpr: 0.04, tpr: 0.45 },
      { fpr: 0.09, tpr: 0.72 },
      { fpr: 0.16, tpr: 0.87 },
      { fpr: 0.25, tpr: 0.93 },
      { fpr: 0.42, tpr: 0.97 },
      { fpr: 0.68, tpr: 0.99 },
      { fpr: 1.0, tpr: 1.0 }
    ],
    confusionMatrix: { tp: 1645, fp: 340, tn: 4834, fn: 224 }
  },
  {
    id: 'M-03',
    name: 'Decision Tree',
    accuracy: 91.4,
    precision: 88.6,
    recall: 87.2,
    f1Score: 87.9,
    trainingTimeMs: 180,
    predictionTimeMs: 4,
    isBestModel: false,
    status: 'Experimental',
    advantages: [
      'Ultra-fast execution (< 5ms per inference).',
      '100% human-interpretable decision tree logic for compliance.'
    ],
    disadvantages: [
      'Prone to overfitting on small sample variances.',
      'Lower precision on continuous billing parameters.'
    ],
    rocData: [
      { fpr: 0, tpr: 0 },
      { fpr: 0.08, tpr: 0.35 },
      { fpr: 0.15, tpr: 0.58 },
      { fpr: 0.24, tpr: 0.74 },
      { fpr: 0.38, tpr: 0.85 },
      { fpr: 0.55, tpr: 0.92 },
      { fpr: 0.78, tpr: 0.97 },
      { fpr: 1.0, tpr: 1.0 }
    ],
    confusionMatrix: { tp: 1530, fp: 410, tn: 4764, fn: 339 }
  },
  {
    id: 'M-04',
    name: 'Logistic Regression',
    accuracy: 89.6,
    precision: 86.1,
    recall: 84.8,
    f1Score: 85.4,
    trainingTimeMs: 95,
    predictionTimeMs: 2,
    isBestModel: false,
    status: 'Experimental',
    advantages: [
      'Extremely lightweight with near-instant training.',
      'Provides direct linear coefficient weights.'
    ],
    disadvantages: [
      'Assumes linear boundary relationship between parameters.',
      'Lower recall on multi-package bundle interactions.'
    ],
    rocData: [
      { fpr: 0, tpr: 0 },
      { fpr: 0.12, tpr: 0.30 },
      { fpr: 0.20, tpr: 0.52 },
      { fpr: 0.32, tpr: 0.68 },
      { fpr: 0.48, tpr: 0.80 },
      { fpr: 0.65, tpr: 0.89 },
      { fpr: 0.82, tpr: 0.95 },
      { fpr: 1.0, tpr: 1.0 }
    ],
    confusionMatrix: { tp: 1485, fp: 480, tn: 4694, fn: 384 }
  }
];

export const initialCustomers: Customer[] = [
  {
    id: 'CUST-7012',
    name: 'Sarah Jenkins',
    email: 'sarah.j@acmecorp.com',
    company: 'Acme Enterprise',
    joinedDate: '2023-01-15',
    status: 'At Risk',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
    inputs: {
      gender: 'Female',
      seniorCitizen: 'No',
      partner: 'No',
      dependents: 'No',
      tenure: 4,
      phoneService: 'Yes',
      multipleLines: 'No',
      internetService: 'Fiber optic',
      onlineSecurity: 'No',
      onlineBackup: 'No',
      deviceProtection: 'No',
      techSupport: 'No',
      streamingTV: 'Yes',
      streamingMovies: 'Yes',
      contract: 'Month-to-month',
      paperlessBilling: 'Yes',
      paymentMethod: 'Electronic check',
      monthlyCharges: 98.45,
      totalCharges: 393.80,
    },
    lastPrediction: {
      prediction: 'Churn',
      churnProbability: 84.6,
      retentionProbability: 15.4,
      riskLevel: 'Critical Risk',
      confidenceScore: 94.2,
      evaluatedModel: 'Random Forest Classifier v2.4',
      timestamp: '2026-07-20 14:32',
      businessRecommendations: [
        'Offer 15% discount on an annual fiber optic subscription renewal.',
        'Assign a dedicated Customer Success Manager for proactive onboarding.',
        'Bundle complimentary Tech Support & Device Protection for 6 months.'
      ],
      keyFactors: [
        { feature: 'Contract Type', impact: 38.5, description: 'Month-to-month contract carries highest churn propensity.' },
        { feature: 'Tenure', impact: 24.2, description: 'Low tenure (4 months) makes user vulnerable to early churn.' },
        { feature: 'Internet Service', impact: 18.0, description: 'Fiber optic with zero tech support leads to satisfaction drops.' },
        { feature: 'Payment Method', impact: 12.4, description: 'Electronic check payments correlate strongly with cancellation.' }
      ]
    }
  },
  {
    id: 'CUST-8841',
    name: 'Michael Chen',
    email: 'm.chen@apextechnologies.io',
    company: 'Apex Technologies',
    joinedDate: '2021-08-20',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    inputs: {
      gender: 'Male',
      seniorCitizen: 'No',
      partner: 'Yes',
      dependents: 'Yes',
      tenure: 48,
      phoneService: 'Yes',
      multipleLines: 'Yes',
      internetService: 'Fiber optic',
      onlineSecurity: 'Yes',
      onlineBackup: 'Yes',
      deviceProtection: 'Yes',
      techSupport: 'Yes',
      streamingTV: 'Yes',
      streamingMovies: 'Yes',
      contract: 'Two year',
      paperlessBilling: 'Yes',
      paymentMethod: 'Bank transfer (automatic)',
      monthlyCharges: 112.30,
      totalCharges: 5390.40,
    },
    lastPrediction: {
      prediction: 'Retain',
      churnProbability: 4.2,
      retentionProbability: 95.8,
      riskLevel: 'Low Risk',
      confidenceScore: 98.1,
      evaluatedModel: 'Random Forest Classifier v2.4',
      timestamp: '2026-07-19 11:10',
      businessRecommendations: [
        'Consider upsell for VIP multi-seat cloud backup tier.',
        'Enroll in Brand Loyalty Rewards Program.'
      ],
      keyFactors: [
        { feature: 'Contract Type', impact: -45.0, description: 'Two-year commitment yields maximum retention safety.' },
        { feature: 'Tenure', impact: -30.0, description: '48 months established loyalty history.' },
        { feature: 'Tech Support', impact: -15.0, description: 'Fully bundled security & support stack.' }
      ]
    }
  },
  {
    id: 'CUST-3109',
    name: 'Elena Rostova',
    email: 'elena@novasoft.com',
    company: 'NovaSoft Systems',
    joinedDate: '2024-03-10',
    status: 'At Risk',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
    inputs: {
      gender: 'Female',
      seniorCitizen: 'No',
      partner: 'Yes',
      dependents: 'No',
      tenure: 11,
      phoneService: 'Yes',
      multipleLines: 'Yes',
      internetService: 'Fiber optic',
      onlineSecurity: 'No',
      onlineBackup: 'Yes',
      deviceProtection: 'No',
      techSupport: 'No',
      streamingTV: 'Yes',
      streamingMovies: 'No',
      contract: 'Month-to-month',
      paperlessBilling: 'Yes',
      paymentMethod: 'Credit card (automatic)',
      monthlyCharges: 89.10,
      totalCharges: 980.10,
    },
    lastPrediction: {
      prediction: 'Churn',
      churnProbability: 68.3,
      retentionProbability: 31.7,
      riskLevel: 'High Risk',
      confidenceScore: 91.5,
      evaluatedModel: 'Random Forest Classifier v2.4',
      timestamp: '2026-07-18 09:45',
      businessRecommendations: [
        'Offer free 3-month trial of Premium Tech Support.',
        'Encourage transition from month-to-month to 1-year contract with 10% billing credit.'
      ],
      keyFactors: [
        { feature: 'Contract Type', impact: 32.0, description: 'Month-to-month flexibility increases attrition risk.' },
        { feature: 'Tech Support', impact: 20.5, description: 'Absence of technical assistance.' }
      ]
    }
  },
  {
    id: 'CUST-5542',
    name: 'David Vance',
    email: 'd.vance@vanguardlogistics.com',
    company: 'Vanguard Logistics',
    joinedDate: '2022-11-04',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
    inputs: {
      gender: 'Male',
      seniorCitizen: 'No',
      partner: 'Yes',
      dependents: 'Yes',
      tenure: 32,
      phoneService: 'Yes',
      multipleLines: 'No',
      internetService: 'DSL',
      onlineSecurity: 'Yes',
      onlineBackup: 'Yes',
      deviceProtection: 'Yes',
      techSupport: 'Yes',
      streamingTV: 'No',
      streamingMovies: 'No',
      contract: 'One year',
      paperlessBilling: 'No',
      paymentMethod: 'Bank transfer (automatic)',
      monthlyCharges: 64.50,
      totalCharges: 2064.00,
    },
    lastPrediction: {
      prediction: 'Retain',
      churnProbability: 12.8,
      retentionProbability: 87.2,
      riskLevel: 'Low Risk',
      confidenceScore: 96.0,
      evaluatedModel: 'Random Forest Classifier v2.4',
      timestamp: '2026-07-17 16:20',
      businessRecommendations: [
        'Send quarterly customer satisfaction check-in.',
        'Propose Fiber Optic upgrade with locked-in DSL pricing.'
      ],
      keyFactors: [
        { feature: 'Contract Type', impact: -22.0, description: '1-Year contract provides solid baseline.' },
        { feature: 'Tech Support', impact: -18.0, description: 'Active Tech Support reduces frustration.' }
      ]
    }
  },
  {
    id: 'CUST-1904',
    name: 'Amara Okafor',
    email: 'a.okafor@lumina.org',
    company: 'Lumina Global',
    joinedDate: '2020-05-14',
    status: 'Retained',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150',
    inputs: {
      gender: 'Female',
      seniorCitizen: 'No',
      partner: 'Yes',
      dependents: 'Yes',
      tenure: 62,
      phoneService: 'Yes',
      multipleLines: 'Yes',
      internetService: 'Fiber optic',
      onlineSecurity: 'Yes',
      onlineBackup: 'Yes',
      deviceProtection: 'Yes',
      techSupport: 'Yes',
      streamingTV: 'Yes',
      streamingMovies: 'Yes',
      contract: 'Two year',
      paperlessBilling: 'Yes',
      paymentMethod: 'Credit card (automatic)',
      monthlyCharges: 115.80,
      totalCharges: 7179.60,
    },
    lastPrediction: {
      prediction: 'Retain',
      churnProbability: 2.1,
      retentionProbability: 97.9,
      riskLevel: 'Low Risk',
      confidenceScore: 99.1,
      evaluatedModel: 'Neural Network Deep Classifier v1.2',
      timestamp: '2026-07-20 10:15',
      businessRecommendations: [
        'Invite to Client Advisory Board.',
        'Feature as Case Study showcase.'
      ],
      keyFactors: [
        { feature: 'Tenure', impact: -50.0, description: 'High tenure (62 months).' },
        { feature: 'Contract Type', impact: -40.0, description: 'Two-year automatic renewal.' }
      ]
    }
  }
];

export const mockAnalyticsOverview: AnalyticsOverview = {
  totalCustomers: 7043,
  retentionRate: 73.4,
  churnRate: 26.6,
  predictionsToday: 1248,
  revenueSaved: 482500,
  highRiskCustomersCount: 452,
  bestModelName: 'Random Forest',
  modelAccuracy: 94.8,
  monthlyTrends: [
    { month: 'Feb', retained: 4920, churned: 1820, rate: 73.0, revenueLoss: 142000 },
    { month: 'Mar', retained: 5010, churned: 1780, rate: 73.8, revenueLoss: 138000 },
    { month: 'Apr', retained: 5080, churned: 1710, rate: 74.8, revenueLoss: 129000 },
    { month: 'May', retained: 5120, churned: 1690, rate: 75.1, revenueLoss: 125000 },
    { month: 'Jun', retained: 5150, churned: 1650, rate: 75.7, revenueLoss: 118000 },
    { month: 'Jul', retained: 5174, churned: 1869, rate: 73.4, revenueLoss: 134000 }
  ],
  contractDistribution: [
    { name: 'Month-to-month', value: 3875, churnRate: 42.7, color: '#3b82f6' },
    { name: 'One year', value: 1473, churnRate: 11.2, color: '#6366f1' },
    { name: 'Two year', value: 1695, churnRate: 2.8, color: '#8b5cf6' }
  ],
  paymentDistribution: [
    { name: 'Electronic check', value: 2365, churnRate: 45.2 },
    { name: 'Mailed check', value: 1612, churnRate: 19.1 },
    { name: 'Bank transfer', value: 1544, churnRate: 16.7 },
    { name: 'Credit card', value: 1522, churnRate: 15.2 }
  ],
  tenureDistribution: [
    { range: '0-12 Mos', count: 2180, churnCount: 980 },
    { range: '13-24 Mos', count: 1420, churnCount: 390 },
    { range: '25-36 Mos', count: 1150, churnCount: 220 },
    { range: '37-48 Mos', count: 980, churnCount: 140 },
    { range: '49-60 Mos', count: 720, churnCount: 80 },
    { range: '61-72 Mos', count: 593, churnCount: 59 }
  ],
  confidenceDistribution: [
    { range: '95%-100%', count: 3240 },
    { range: '90%-94%', count: 2150 },
    { range: '85%-89%', count: 1120 },
    { range: '80%-84%', count: 380 },
    { range: '< 80%', count: 153 }
  ],
  riskDistribution: [
    { level: 'Low Risk', count: 4280, percentage: 60.8, color: '#10b981' },
    { level: 'Medium Risk', count: 1240, percentage: 17.6, color: '#f59e0b' },
    { level: 'High Risk', count: 915, percentage: 13.0, color: '#f97316' },
    { level: 'Critical Risk', count: 608, percentage: 8.6, color: '#ef4444' }
  ],
  featureImportance: [
    { feature: 'Contract Type', importance: 0.38, category: 'Contract' },
    { feature: 'Tenure (Months)', importance: 0.26, category: 'Usage' },
    { feature: 'Internet Service (Fiber)', importance: 0.14, category: 'Usage' },
    { feature: 'Tech Support (None)', importance: 0.09, category: 'Usage' },
    { feature: 'Monthly Charges', importance: 0.07, category: 'Billing' },
    { feature: 'Payment Method (E-Check)', importance: 0.06, category: 'Billing' }
  ],
  rocCurveData: [
    { fpr: 0, tpr: 0 },
    { fpr: 0.05, tpr: 0.42 },
    { fpr: 0.10, tpr: 0.68 },
    { fpr: 0.18, tpr: 0.84 },
    { fpr: 0.28, tpr: 0.91 },
    { fpr: 0.45, tpr: 0.96 },
    { fpr: 0.70, tpr: 0.99 },
    { fpr: 1.0, tpr: 1.0 }
  ],
  confusionMatrix: {
    actualPositive: { predictedPositive: 1620, predictedNegative: 249 },
    actualNegative: { predictedPositive: 312, predictedNegative: 4862 }
  }
};

export const initialReports: ReportItem[] = [
  {
    id: 'REP-2026-001',
    title: 'Customer Retention & Executive Summary',
    type: 'Executive Brief',
    generatedDate: '2026-07-15',
    fileSize: '4.2 MB',
    format: 'PDF',
    downloadUrl: '#'
  },
  {
    id: 'REP-2026-002',
    title: 'Model Performance & Benchmark Analysis',
    type: 'Model Performance',
    generatedDate: '2026-07-18',
    fileSize: '1.8 MB',
    format: 'Excel',
    downloadUrl: '#'
  },
  {
    id: 'REP-2026-003',
    title: 'High Risk Customer Contact Sheet & Actions',
    type: 'Risk Audit',
    generatedDate: '2026-07-20',
    fileSize: '890 KB',
    format: 'CSV',
    downloadUrl: '#'
  }
];

export const defaultProfile: UserProfile = {
  id: 'USR-9901',
  fullName: 'Alex Vance',
  email: 'alex.vance@retentioniq.com',
  organization: 'Acme Global Analytics',
  role: 'Lead Retention Officer & Data Scientist',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
  bio: 'Overseeing enterprise customer retention analytics, predictive churn modeling, and automated retention workflows.',
  joinedDate: 'January 2024',
  twoFactorEnabled: true
};

export const defaultSettings: AppSettings = {
  theme: 'dark',
  notifications: {
    emailAlerts: true,
    highRiskThreshold: 75,
    weeklySummary: true
  },
  security: {
    requireTwoFactor: true,
    sessionTimeoutMinutes: 30
  },
  language: 'English (US)',
  apiBaseUrl: 'http://localhost:8000/api/v1',
  selectedModel: 'Random Forest'
};
