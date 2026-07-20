import apiClient from './api';
import { MLModelMetric } from '../types';

export const MOCK_MODELS: MLModelMetric[] = [
  {
    id: 'MOD-RF-01',
    modelName: 'Random Forest Classifier',
    algorithm: 'Ensemble Learning (Bagging Decision Trees)',
    accuracy: 91.4,
    precision: 89.2,
    recall: 88.5,
    f1Score: 88.8,
    rocAuc: 94.6,
    trainingTimeMs: 1420,
    predictionTimeMs: 12,
    isBestModel: true,
    description: 'Optimal balance of accuracy, feature interpretability, and resilience to outliers.'
  },
  {
    id: 'MOD-NN-02',
    modelName: 'Deep Neural Network (MLP)',
    algorithm: 'Multi-Layer Perceptron (3 Dense Layers with ReLU & Dropout)',
    accuracy: 92.1,
    precision: 87.8,
    recall: 90.2,
    f1Score: 89.0,
    rocAuc: 95.1,
    trainingTimeMs: 8450,
    predictionTimeMs: 38,
    isBestModel: false,
    description: 'Slightly higher raw accuracy but requires significantly more compute and longer inference latency.'
  },
  {
    id: 'MOD-DT-03',
    modelName: 'Decision Tree Classifier',
    algorithm: 'CART (Classification and Regression Trees)',
    accuracy: 83.5,
    precision: 79.1,
    recall: 81.4,
    f1Score: 80.2,
    rocAuc: 84.8,
    trainingTimeMs: 180,
    predictionTimeMs: 3,
    isBestModel: false,
    description: 'Fastest training speed and simple tree visualization, but prone to high variance on new unseen data.'
  },
  {
    id: 'MOD-LR-04',
    modelName: 'Logistic Regression',
    algorithm: 'Generalized Linear Model with L2 Regularization',
    accuracy: 80.2,
    precision: 76.5,
    recall: 77.8,
    f1Score: 77.1,
    rocAuc: 82.3,
    trainingTimeMs: 95,
    predictionTimeMs: 2,
    isBestModel: false,
    description: 'Baseline statistical model offering clear linear odds ratio coefficients.'
  }
];

export const modelService = {
  async getModelMetrics(): Promise<MLModelMetric[]> {
    try {
      const response = await apiClient.get('/models/comparison');
      return response.data;
    } catch {
      return MOCK_MODELS;
    }
  }
};
