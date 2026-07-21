import apiClient from './api';
import { Customer, RiskLevel, CustomerStatus } from '../types';
import { datasetService } from './datasetService';

export const INITIAL_CUSTOMERS: Customer[] = [];

let localCustomersStore: Customer[] = datasetService.getDataset();

if (typeof window !== 'undefined') {
  window.addEventListener('dataset-updated', (e: any) => {
    localCustomersStore = e.detail || datasetService.getDataset();
  });
}

export const customerService = {
  async getCustomers(query?: { search?: string; plan?: string; contract?: string; risk?: string }): Promise<Customer[]> {
    try {
      const response = await apiClient.get('/customers', { params: query });
      return response.data;
    } catch {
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
    }
  },

  async getCustomerById(id: string): Promise<Customer | undefined> {
    try {
      const response = await apiClient.get(`/customers/${id}`);
      return response.data;
    } catch {
      return localCustomersStore.find(c => c.id === id);
    }
  },

  async createCustomer(data: Omit<Customer, 'id' | 'joinDate' | 'status' | 'riskLevel' | 'cancellationProbability'>): Promise<Customer> {
    try {
      const response = await apiClient.post('/customers', data);
      return response.data;
    } catch {
      const newCustomer: Customer = {
        ...data,
        id: `CUST-${Math.floor(1000 + Math.random() * 9000)}`,
        status: 'Active',
        riskLevel: data.monthlyCharges > 100 && data.contractType === 'Month-to-Month' ? 'HIGH' : 'LOW',
        cancellationProbability: data.monthlyCharges > 100 && data.contractType === 'Month-to-Month' ? 78.4 : 12.5,
        joinDate: new Date().toISOString().split('T')[0]
      };
      localCustomersStore.unshift(newCustomer);
      return newCustomer;
    }
  },

  async updateCustomer(id: string, updates: Partial<Customer>): Promise<Customer> {
    try {
      const response = await apiClient.put(`/customers/${id}`, updates);
      return response.data;
    } catch {
      const idx = localCustomersStore.findIndex(c => c.id === id);
      if (idx !== -1) {
        localCustomersStore[idx] = { ...localCustomersStore[idx], ...updates };
        return localCustomersStore[idx];
      }
      throw new Error('Customer not found');
    }
  },

  async deleteCustomer(id: string): Promise<boolean> {
    try {
      await apiClient.delete(`/customers/${id}`);
      return true;
    } catch {
      localCustomersStore = localCustomersStore.filter(c => c.id !== id);
      return true;
    }
  }
};
