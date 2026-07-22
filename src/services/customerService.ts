import apiClient from './api';
import { Customer, RiskLevel, CustomerStatus } from '../types';
import { datasetService } from './datasetService';
import { predictionService } from './predictionService';

export const INITIAL_CUSTOMERS: Customer[] = [];

let localCustomersStore: Customer[] = datasetService.getDataset();

if (typeof window !== 'undefined') {
  window.addEventListener('dataset-updated', (e: any) => {
    localCustomersStore = e.detail || datasetService.getDataset();
  });
}

export const customerService = {
  async getCustomers(query?: { search?: string; plan?: string; contract?: string; risk?: string }): Promise<Customer[]> {
    let result = datasetService.getDataset();
    localCustomersStore = result;

    if (query?.search) {
      const s = query.search.toLowerCase();
      result = result.filter(c => c.name.toLowerCase().includes(s) || c.email.toLowerCase().includes(s) || c.id.toLowerCase().includes(s));
    }
    if (query?.plan && query.plan !== 'All') {
      result = result.filter(c => c.subscriptionPlan === query.plan);
    }
    if (query?.contract && query.contract !== 'All') {
      result = result.filter(c => c.contractType === query.contract);
    }
    if (query?.risk && query.risk !== 'All') {
      result = result.filter(c => c.riskLevel === query.risk);
    }
    return result;
  },

  async getCustomerById(id: string): Promise<Customer | undefined> {
    const list = datasetService.getDataset();
    return list.find(c => c.id === id);
  },

  async createCustomer(data: Omit<Customer, 'id' | 'joinDate' | 'status' | 'riskLevel' | 'cancellationProbability'>): Promise<Customer> {
    let cancellationProbability = 20.0;
    let riskLevel: RiskLevel = 'LOW';
    let status: CustomerStatus = 'Active';

    try {
      const predRes = await predictionService.predictCancellation({
        name: data.name,
        gender: 'Female',
        seniorCitizen: false,
        partner: true,
        dependents: false,
        tenureMonths: data.tenureMonths,
        subscriptionPlan: data.subscriptionPlan,
        contractType: data.contractType,
        paperlessBilling: data.paperlessBilling ?? true,
        paymentMethod: data.paymentMethod,
        monthlyCharges: data.monthlyCharges,
        totalCharges: data.totalCharges,
        supportTickets: data.supportTicketsCount || 1,
        avgMonthlyUsageHours: data.streamingUsageHours || 30
      });

      cancellationProbability = predRes.cancellationProbability;
      riskLevel = predRes.riskLevel;
      status = riskLevel === 'HIGH' ? 'At Risk' : 'Active';
    } catch {
      cancellationProbability = data.monthlyCharges > 90 && data.contractType === 'Month-to-Month' ? 78.4 : 18.5;
      riskLevel = cancellationProbability >= 70 ? 'HIGH' : (cancellationProbability >= 40 ? 'MEDIUM' : 'LOW');
      status = riskLevel === 'HIGH' ? 'At Risk' : 'Active';
    }

    const newCustomer: Customer = {
      ...data,
      id: `CUST-${Math.floor(1000 + Math.random() * 9000)}`,
      status,
      riskLevel,
      cancellationProbability,
      joinDate: new Date().toISOString().split('T')[0]
    };

    const currentDataset = datasetService.getDataset();
    currentDataset.unshift(newCustomer);
    datasetService.setDataset(currentDataset);

    return newCustomer;
  },

  async updateCustomer(id: string, updates: Partial<Customer>): Promise<Customer> {
    const list = datasetService.getDataset();
    const idx = list.findIndex(c => c.id === id);
    if (idx !== -1) {
      list[idx] = { ...list[idx], ...updates };
      datasetService.setDataset(list);
      return list[idx];
    }
    throw new Error('Customer not found');
  },

  async deleteCustomer(id: string): Promise<boolean> {
    const list = datasetService.getDataset();
    const updated = list.filter(c => c.id !== id);
    datasetService.setDataset(updated);
    return true;
  }
};
