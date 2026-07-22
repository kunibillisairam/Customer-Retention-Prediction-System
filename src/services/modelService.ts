import apiClient from './api';
import { MLModelMetric } from '../types';

export const MOCK_MODELS: MLModelMetric[] = [
  {
    id: 'MOD-RF-01',
    modelName: 'Random Forest Classifier',
    algorithm: 'Ensemble Learning (Bagging Decision Trees)',
    accuracy: 79.9,
    precision: 66.2,
    recall: 49.7,
    f1Score: 56.8,
    rocAuc: 82.4,
    trainingTimeMs: 1420,
    predictionTimeMs: 12,
    isBestModel: true,
    description: 'Optimal balance of accuracy, feature interpretability, and resilience to outliers trained on Telco Customer Churn dataset.'
  },
  {
    id: 'MOD-DT-02',
    modelName: 'Decision Tree Classifier',
    algorithm: 'CART (Classification and Regression Trees)',
    accuracy: 73.5,
    precision: 58.1,
    recall: 52.4,
    f1Score: 55.1,
    rocAuc: 68.8,
    trainingTimeMs: 180,
    predictionTimeMs: 3,
    isBestModel: false,
    description: 'Fast training speed and simple tree visualization, but prone to high variance.'
  },
  {
    id: 'MOD-LR-03',
    modelName: 'Logistic Regression',
    algorithm: 'Generalized Linear Model with L2 Regularization',
    accuracy: 78.2,
    precision: 63.5,
    recall: 48.8,
    f1Score: 55.1,
    rocAuc: 81.3,
    trainingTimeMs: 95,
    predictionTimeMs: 2,
    isBestModel: false,
    description: 'Baseline statistical model offering clear linear odds ratio coefficients.'
  }
];

export const modelService = {
  async getModelMetrics(): Promise<MLModelMetric[]> {
    try {
      const response = await apiClient.get('/api/models/comparison');
      return response.data;
    } catch {
      return MOCK_MODELS;
    }
  }
};
