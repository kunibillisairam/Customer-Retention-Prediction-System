export type SubscriptionPlan = 'Basic' | 'Standard' | 'Premium' | 'Enterprise';
export type ContractType = 'Month-to-Month' | 'One Year' | 'Two Year';
export type PaymentMethod = 'Credit Card' | 'Bank Transfer' | 'Electronic Check' | 'Mailed Check' | 'UPI';
export type RiskLevel = 'HIGH' | 'MEDIUM' | 'LOW';
export type CustomerStatus = 'Active' | 'At Risk' | 'Cancelled' | 'Pending';

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  subscriptionPlan: SubscriptionPlan;
  contractType: ContractType;
  paymentMethod: PaymentMethod;
  monthlyCharges: number;
  totalCharges: number;
  tenureMonths: number;
  status: CustomerStatus;
  riskLevel: RiskLevel;
  cancellationProbability: number;
  joinDate: string;
  lastLoginDate: string;
  supportTicketsCount: number;
  streamingUsageHours: number;
  deviceCount: number;
  paperlessBilling: boolean;
}

export interface PredictionRequest {
  customerId?: string;
  name?: string;
  gender?: string;
  seniorCitizen?: boolean;
  partner?: boolean;
  dependents?: boolean;
  tenureMonths: number;
  subscriptionPlan: SubscriptionPlan;
  contractType: ContractType;
  paperlessBilling?: boolean;
  paymentMethod: PaymentMethod;
  monthlyCharges: number;
  totalCharges?: number;
  supportTickets?: number;
  avgMonthlyUsageHours?: number;
  latePaymentsCount?: number;
}

export interface ContributingFactor {
  factor: string;
  impactWeight: number;
  description: string;
}

export interface PredictionResult {
  id: string;
  customerId: string;
  customerName: string;
  prediction: 'Will Cancel' | 'Will Retain';
  cancellationProbability: number;
  confidenceScore: number;
  riskLevel: RiskLevel;
  businessRecommendation: string;
  topContributingFactors: ContributingFactor[];
  timestamp: string;
  modelUsed: string;
}

export interface DashboardKPIs {
  totalCustomers: number;
  activeSubscribers: number;
  highRiskCustomers: number;
  monthlyRevenue: number;
  retentionRate: number;
  cancellationRate: number;
  monthlyRevenueTrendPct: number;
  highRiskTrendPct: number;
}

export interface AnalyticsData {
  cancellationByContract: { contract: string; cancelled: number; retained: number }[];
  cancellationByPaymentMethod: { method: string; cancelled: number; retained: number }[];
  cancellationByPlan: { plan: string; count: number; riskRate: number }[];
  revenueLossByMonth: { month: string; estimatedLoss: number; retainedRevenue: number }[];
  featureImportance: { feature: string; importancePct: number }[];
}

export interface MLModelMetric {
  id: string;
  modelName: string;
  algorithm: string;
  accuracy: number;
  precision: number;
  recall: number;
  f1Score: number;
  rocAuc: number;
  trainingTimeMs: number;
  predictionTimeMs: number;
  isBestModel: boolean;
  description: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  category?: string;
  timestamp: string;
  isRead?: boolean;
  read?: boolean;
  severity?: 'critical' | 'high' | 'medium' | 'info' | string;
  type?: 'info' | 'warning' | 'alert' | 'success' | string;
  customerId?: string;
  link?: string;
}

export interface ReportItem {
  id: string;
  title: string;
  category?: string;
  type?: string;
  generatedDate: string;
  fileSize: string;
  recordCount?: number;
  downloadUrl?: string;
}
