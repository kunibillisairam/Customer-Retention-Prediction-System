export interface CustomerInput {
  gender: 'Male' | 'Female';
  seniorCitizen: 'Yes' | 'No';
  partner: 'Yes' | 'No';
  dependents: 'Yes' | 'No';
  tenure: number;
  phoneService: 'Yes' | 'No';
  multipleLines: 'Yes' | 'No' | 'No phone service';
  internetService: 'DSL' | 'Fiber optic' | 'No';
  onlineSecurity: 'Yes' | 'No' | 'No internet service';
  onlineBackup: 'Yes' | 'No' | 'No internet service';
  deviceProtection: 'Yes' | 'No' | 'No internet service';
  techSupport: 'Yes' | 'No' | 'No internet service';
  streamingTV: 'Yes' | 'No' | 'No internet service';
  streamingMovies: 'Yes' | 'No' | 'No internet service';
  contract: 'Month-to-month' | 'One year' | 'Two year';
  paperlessBilling: 'Yes' | 'No';
  paymentMethod: 'Electronic check' | 'Mailed check' | 'Bank transfer (automatic)' | 'Credit card (automatic)';
  monthlyCharges: number;
  totalCharges: number;
}

export type RiskLevel = 'Low Risk' | 'Medium Risk' | 'High Risk' | 'Critical Risk';
export type CustomerStatus = 'Active' | 'At Risk' | 'Churned' | 'Retained';

export interface FeatureImpact {
  feature: string;
  impact: number;
  description: string;
}

export interface PredictionResult {
  prediction: 'Retain' | 'Churn';
  churnProbability: number;
  retentionProbability: number;
  riskLevel: RiskLevel;
  confidenceScore: number;
  businessRecommendations: string[];
  keyFactors: FeatureImpact[];
  evaluatedModel: string;
  timestamp: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  company: string;
  joinedDate: string;
  inputs: CustomerInput;
  lastPrediction?: PredictionResult;
  status: CustomerStatus;
  avatar: string;
}

export interface MetricCardData {
  title: string;
  value: string;
  change: string;
  changeType: 'positive' | 'negative' | 'neutral';
  period: string;
  iconName: string;
}

export interface MonthlyTrend {
  month: string;
  retained: number;
  churned: number;
  rate: number;
  revenueLoss: number;
}

export interface FeatureImportance {
  feature: string;
  importance: number;
  category: 'Contract' | 'Usage' | 'Demographic' | 'Billing';
}

export interface ModelComparisonMetrics {
  id: string;
  name: string;
  accuracy: number;
  precision: number;
  recall: number;
  f1Score: number;
  trainingTimeMs: number;
  predictionTimeMs: number;
  isBestModel: boolean;
  status: 'Production Ready' | 'Experimental' | 'Deprecated';
  advantages: string[];
  disadvantages: string[];
  rocData: { fpr: number; tpr: number }[];
  confusionMatrix: {
    tp: number;
    fp: number;
    tn: number;
    fn: number;
  };
}

export interface AnalyticsOverview {
  totalCustomers: number;
  retentionRate: number;
  churnRate: number;
  predictionsToday: number;
  revenueSaved: number;
  highRiskCustomersCount: number;
  bestModelName: string;
  modelAccuracy: number;
  monthlyTrends: MonthlyTrend[];
  contractDistribution: { name: string; value: number; churnRate: number; color: string }[];
  paymentDistribution: { name: string; value: number; churnRate: number }[];
  tenureDistribution: { range: string; count: number; churnCount: number }[];
  confidenceDistribution: { range: string; count: number }[];
  riskDistribution: { level: string; count: number; percentage: number; color: string }[];
  featureImportance: FeatureImportance[];
  rocCurveData: { fpr: number; tpr: number }[];
  confusionMatrix: {
    actualPositive: { predictedPositive: number; predictedNegative: number };
    actualNegative: { predictedPositive: number; predictedNegative: number };
  };
}

export interface ReportItem {
  id: string;
  title: string;
  type: 'Prediction Summary' | 'Model Performance' | 'Executive Brief' | 'Risk Audit' | 'Customer Analytics';
  generatedDate: string;
  fileSize: string;
  format: 'PDF' | 'Excel' | 'CSV';
  downloadUrl: string;
}

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  organization: string;
  role: string;
  avatarUrl: string;
  bio: string;
  joinedDate: string;
  twoFactorEnabled: boolean;
}

export interface AppSettings {
  theme: 'light' | 'dark' | 'system';
  notifications: {
    emailAlerts: boolean;
    highRiskThreshold: number;
    weeklySummary: boolean;
  };
  security: {
    requireTwoFactor: boolean;
    sessionTimeoutMinutes: number;
  };
  language: string;
  apiBaseUrl: string;
  selectedModel: 'Logistic Regression' | 'Decision Tree' | 'Random Forest' | 'Neural Network';
}
