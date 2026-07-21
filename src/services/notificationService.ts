import apiClient from './api';
import { NotificationItem } from '../types';
import { datasetService } from './datasetService';

export const notificationService = {
  async getNotifications(): Promise<NotificationItem[]> {
    try {
      const response = await apiClient.get('/notifications');
      return response.data;
    } catch {
      const customers = datasetService.getDataset();
      if (customers.length === 0) return [];

      const highRisk = customers.filter(c => c.riskLevel === 'HIGH');
      const notifications: NotificationItem[] = highRisk.slice(0, 5).map((c, idx) => ({
        id: `NOTIF-${idx + 1}`,
        title: 'High Churn Risk Alert',
        message: `Customer ${c.name} (${c.id}) flagged with ${c.cancellationProbability}% cancellation probability on ${c.subscriptionPlan} plan.`,
        category: 'High Risk Alert',
        timestamp: 'Just now',
        isRead: false,
        severity: 'high',
        customerId: c.id
      }));

      notifications.unshift({
        id: 'NOTIF-DATASET',
        title: 'Dataset Loaded',
        message: `Active dataset successfully loaded with ${customers.length} customer records.`,
        category: 'System Notification',
        timestamp: 'Active',
        isRead: true,
        severity: 'info'
      });

      return notifications;
    }
  },

  async markAsRead(id: string): Promise<void> {
    try {
      await apiClient.put(`/notifications/${id}/read`);
    } catch {
      // Handled in UI
    }
  }
};
