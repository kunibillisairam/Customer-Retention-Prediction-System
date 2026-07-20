import apiClient from './api';
import { DashboardKPIs, AnalyticsData } from '../types';

export const analyticsService = {
  async getDashboardKPIs(): Promise<DashboardKPIs> {
    try {
      const response = await apiClient.get('/dashboard');
      return response.data;
    } catch {
      return {
        totalCustomers: 12480,
        activeSubscribers: 10850,
        highRiskCustomers: 1240,
        monthlyRevenue: 1485000,
        retentionRate: 86.9,
        cancellationRate: 13.1,
        monthlyRevenueTrendPct: 4.8,
        highRiskTrendPct: -2.3
      };
    }
  },

  async getAnalyticsData(): Promise<AnalyticsData> {
    try {
      const response = await apiClient.get('/analytics');
      return response.data;
    } catch {
      return {
        cancellationByContract: [
          { contract: 'Month-to-Month', cancelled: 1420, retained: 2800 },
          { contract: 'One Year', cancelled: 210, retained: 3400 },
          { contract: 'Two Year', cancelled: 48, retained: 4402 }
        ],
        cancellationByPaymentMethod: [
          { method: 'Electronic Check', cancelled: 890, retained: 1400 },
          { method: 'Mailed Check', cancelled: 320, retained: 1800 },
          { method: 'Bank Transfer', cancelled: 240, retained: 3600 },
          { method: 'Credit Card', cancelled: 228, retained: 3802 }
        ],
        cancellationByPlan: [
          { plan: 'Basic', count: 3200, riskRate: 24.5 },
          { plan: 'Standard', count: 4500, riskRate: 14.2 },
          { plan: 'Premium', count: 3100, riskRate: 18.8 },
          { plan: 'Enterprise', count: 1680, riskRate: 4.1 }
        ],
        revenueLossByMonth: [
          { month: 'Sep', estimatedLoss: 145000, retainedRevenue: 1320000 },
          { month: 'Oct', estimatedLoss: 158000, retainedRevenue: 1380000 },
          { month: 'Nov', estimatedLoss: 132000, retainedRevenue: 1410000 },
          { month: 'Dec', estimatedLoss: 128000, retainedRevenue: 1440000 },
          { month: 'Jan', estimatedLoss: 119000, retainedRevenue: 1465000 },
          { month: 'Feb', estimatedLoss: 104000, retainedRevenue: 1485000 }
        ],
        featureImportance: [
          { feature: 'Contract Type', importancePct: 34.2 },
          { feature: 'Tenure Months', importancePct: 22.8 },
          { feature: 'Monthly Charges', importancePct: 16.4 },
          { feature: 'Support Tickets', importancePct: 12.1 },
          { feature: 'Payment Method', importancePct: 8.5 },
          { feature: 'Device Usage Hours', importancePct: 6.0 }
        ]
      };
    }
  }
};
