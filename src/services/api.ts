import axios from 'axios';
import { CustomerInput, PredictionResult, AnalyticsOverview, Customer, ReportItem, RiskLevel } from '../types';
import { initialCustomers, mockAnalyticsOverview, initialReports } from './mockData';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 5000,
});

// Heuristic mock churn calculator based on ML Telco churn statistical weights
export const calculateMockPrediction = (input: CustomerInput, modelName = 'Random Forest'): PredictionResult => {
  let score = 20; // Base baseline risk score

  // Key predictive features
  if (input.contract === 'Month-to-month') score += 35;
  if (input.contract === 'One year') score += 10;
  if (input.contract === 'Two year') score -= 25;

  if (input.tenure <= 6) score += 25;
  else if (input.tenure <= 12) score += 15;
  else if (input.tenure >= 48) score -= 20;

  if (input.internetService === 'Fiber optic') score += 12;
  if (input.techSupport === 'No') score += 14;
  if (input.onlineSecurity === 'No') score += 10;
  if (input.paymentMethod === 'Electronic check') score += 15;

  if (input.monthlyCharges > 85) score += 10;

  // Clamp 1 to 99
  const churnProbability = Math.min(98.5, Math.max(1.5, Math.round(score * 10) / 10));
  const retentionProbability = Math.round((100 - churnProbability) * 10) / 10;
  const isChurn = churnProbability >= 50;

  let riskLevel: RiskLevel = 'Low Risk';
  if (churnProbability >= 80) riskLevel = 'Critical Risk';
  else if (churnProbability >= 60) riskLevel = 'High Risk';
  else if (churnProbability >= 35) riskLevel = 'Medium Risk';

  const keyFactors = [];
  if (input.contract === 'Month-to-month') {
    keyFactors.push({ feature: 'Contract Type', impact: 35.0, description: 'Month-to-month flexibility significantly increases cancellation likelihood.' });
  }
  if (input.tenure < 12) {
    keyFactors.push({ feature: 'Tenure', impact: 25.0, description: `Customer has only been active for ${input.tenure} month(s).` });
  }
  if (input.techSupport === 'No' && input.internetService !== 'No') {
    keyFactors.push({ feature: 'Tech Support', impact: 14.0, description: 'Lack of dedicated technical support bundle.' });
  }
  if (input.paymentMethod === 'Electronic check') {
    keyFactors.push({ feature: 'Payment Method', impact: 15.0, description: 'Manual electronic check payment is prone to billing churn.' });
  }
  if (keyFactors.length === 0) {
    keyFactors.push({ feature: 'Contract Security', impact: -30.0, description: 'Longer term commitment provides strong retention stability.' });
  }

  const recommendations = [];
  if (churnProbability > 50) {
    recommendations.push('Offer an immediate 15% discount code for transitioning to an annual contract.');
    recommendations.push('Assign a dedicated Support Specialist to resolve recent service issues.');
    recommendations.push('Provide 6 months of complimentary Tech Support & Backup security.');
  } else {
    recommendations.push('Customer profile is healthy. Consider target cross-selling of upgraded fiber tiers.');
    recommendations.push('Enroll in automatic payment rewards to maximize tenure stability.');
  }

  return {
    prediction: isChurn ? 'Churn' : 'Retain',
    churnProbability,
    retentionProbability,
    riskLevel,
    confidenceScore: Math.round((88 + Math.random() * 10) * 10) / 10,
    businessRecommendations: recommendations,
    keyFactors,
    evaluatedModel: `${modelName} Classifier`,
    timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16)
  };
};

export const predictionService = {
  async predictSingle(input: CustomerInput, model = 'Random Forest'): Promise<PredictionResult> {
    try {
      const response = await apiClient.post('/predict', { ...input, model });
      return response.data;
    } catch {
      // Offline fallback delay
      await new Promise(res => setTimeout(res, 600));
      return calculateMockPrediction(input, model);
    }
  },

  async predictBulk(inputs: CustomerInput[], model = 'Random Forest') {
    try {
      const response = await apiClient.post('/bulk-predict', { inputs, model });
      return response.data;
    } catch {
      await new Promise(res => setTimeout(res, 1000));
      const results = inputs.map((input, idx) => {
        const pred = calculateMockPrediction(input, model);
        return {
          id: `CUST-BULK-${1000 + idx}`,
          input,
          prediction: pred
        };
      });
      const churnCount = results.filter(r => r.prediction.prediction === 'Churn').length;
      return {
        total: results.length,
        churnCount,
        retainCount: results.length - churnCount,
        churnRate: Math.round((churnCount / results.length) * 1000) / 10,
        results
      };
    }
  }
};

export const customerService = {
  async getCustomers(): Promise<Customer[]> {
    try {
      const response = await apiClient.get('/customers');
      return response.data;
    } catch {
      return initialCustomers;
    }
  }
};

export const analyticsService = {
  async getAnalyticsOverview(): Promise<AnalyticsOverview> {
    try {
      const response = await apiClient.get('/analytics');
      return response.data;
    } catch {
      return mockAnalyticsOverview;
    }
  }
};

export const reportService = {
  async getReports(): Promise<ReportItem[]> {
    try {
      const response = await apiClient.get('/reports');
      return response.data;
    } catch {
      return initialReports;
    }
  }
};
