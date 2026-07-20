import apiClient from './api';
import { Customer, RiskLevel, CustomerStatus } from '../types';

export const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: 'CUST-1092',
    name: 'Sarah Jenkins',
    email: 'sarah.j@enterprise.io',
    phone: '+1 (555) 234-8910',
    subscriptionPlan: 'Premium',
    contractType: 'Month-to-Month',
    paymentMethod: 'Electronic Check',
    monthlyCharges: 119.99,
    totalCharges: 1439.88,
    tenureMonths: 12,
    status: 'At Risk',
    riskLevel: 'HIGH',
    cancellationProbability: 84.5,
    joinDate: '2024-02-15',
    lastLoginDate: '2025-02-10',
    supportTicketsCount: 7,
    streamingUsageHours: 14,
    deviceCount: 4,
    paperlessBilling: true
  },
  {
    id: 'CUST-1093',
    name: 'Marcus Vance',
    email: 'marcus.v@cloudtech.com',
    phone: '+1 (555) 876-1234',
    subscriptionPlan: 'Enterprise',
    contractType: 'Two Year',
    paymentMethod: 'Bank Transfer',
    monthlyCharges: 299.00,
    totalCharges: 7176.00,
    tenureMonths: 24,
    status: 'Active',
    riskLevel: 'LOW',
    cancellationProbability: 8.2,
    joinDate: '2023-01-10',
    lastLoginDate: '2025-02-18',
    supportTicketsCount: 1,
    streamingUsageHours: 180,
    deviceCount: 8,
    paperlessBilling: true
  },
  {
    id: 'CUST-1094',
    name: 'Elena Rostova',
    email: 'elena@cybernet.de',
    phone: '+49 171 555 4321',
    subscriptionPlan: 'Standard',
    contractType: 'One Year',
    paymentMethod: 'Credit Card',
    monthlyCharges: 79.50,
    totalCharges: 954.00,
    tenureMonths: 12,
    status: 'Active',
    riskLevel: 'MEDIUM',
    cancellationProbability: 42.1,
    joinDate: '2024-03-01',
    lastLoginDate: '2025-02-16',
    supportTicketsCount: 3,
    streamingUsageHours: 65,
    deviceCount: 3,
    paperlessBilling: false
  },
  {
    id: 'CUST-1095',
    name: 'David Chen',
    email: 'david.chen@synergy.org',
    phone: '+1 (555) 432-9876',
    subscriptionPlan: 'Basic',
    contractType: 'Month-to-Month',
    paymentMethod: 'Mailed Check',
    monthlyCharges: 49.99,
    totalCharges: 299.94,
    tenureMonths: 6,
    status: 'At Risk',
    riskLevel: 'HIGH',
    cancellationProbability: 91.8,
    joinDate: '2024-08-15',
    lastLoginDate: '2025-01-28',
    supportTicketsCount: 9,
    streamingUsageHours: 4,
    deviceCount: 1,
    paperlessBilling: false
  },
  {
    id: 'CUST-1096',
    name: 'Amara Okafor',
    email: 'amara.o@globaltech.ng',
    phone: '+234 803 555 6789',
    subscriptionPlan: 'Premium',
    contractType: 'One Year',
    paymentMethod: 'Credit Card',
    monthlyCharges: 129.99,
    totalCharges: 2339.82,
    tenureMonths: 18,
    status: 'Active',
    riskLevel: 'LOW',
    cancellationProbability: 14.3,
    joinDate: '2023-08-20',
    lastLoginDate: '2025-02-19',
    supportTicketsCount: 2,
    streamingUsageHours: 120,
    deviceCount: 5,
    paperlessBilling: true
  },
  {
    id: 'CUST-1097',
    name: 'Liam O\'Connor',
    email: 'liam.oc@atlantic.ie',
    phone: '+353 87 555 9012',
    subscriptionPlan: 'Enterprise',
    contractType: 'Two Year',
    paymentMethod: 'Bank Transfer',
    monthlyCharges: 349.00,
    totalCharges: 12564.00,
    tenureMonths: 36,
    status: 'Active',
    riskLevel: 'LOW',
    cancellationProbability: 5.6,
    joinDate: '2022-02-01',
    lastLoginDate: '2025-02-19',
    supportTicketsCount: 0,
    streamingUsageHours: 210,
    deviceCount: 10,
    paperlessBilling: true
  }
];

let localCustomersStore: Customer[] = [...INITIAL_CUSTOMERS];

export const customerService = {
  async getCustomers(query?: { search?: string; plan?: string; contract?: string; risk?: string }): Promise<Customer[]> {
    try {
      const response = await apiClient.get('/customers', { params: query });
      return response.data;
    } catch {
      // Mock Fallback
      let result = [...localCustomersStore];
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
