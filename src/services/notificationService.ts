import apiClient from './api';
import { NotificationItem } from '../types';

export const MOCK_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'NOTIF-01',
    title: 'High Risk Churn Alert',
    message: 'Customer Sarah Jenkins (CUST-1092) flagged with 84.5% cancellation probability.',
    category: 'High Risk Alert',
    timestamp: '10 minutes ago',
    isRead: false,
    severity: 'high',
    customerId: 'CUST-1092'
  },
  {
    id: 'NOTIF-02',
    title: 'Retention Campaign Triggered',
    message: 'Automated 20% discount offer dispatched to 45 high-risk Month-to-Month accounts.',
    category: 'Retention Campaign',
    timestamp: '1 hour ago',
    isRead: false,
    severity: 'medium'
  },
  {
    id: 'NOTIF-03',
    title: 'Model Retraining Complete',
    message: 'Random Forest Classifier v2.4 successfully retrained on 10,000 new monthly records.',
    category: 'System Notification',
    timestamp: '3 hours ago',
    isRead: true,
    severity: 'info'
  },
  {
    id: 'NOTIF-04',
    title: 'High Risk Churn Alert',
    message: 'Customer David Chen (CUST-1095) flagged with 91.8% cancellation probability.',
    category: 'High Risk Alert',
    timestamp: '5 hours ago',
    isRead: true,
    severity: 'high',
    customerId: 'CUST-1095'
  }
];

export const notificationService = {
  async getNotifications(): Promise<NotificationItem[]> {
    try {
      const response = await apiClient.get('/notifications');
      return response.data;
    } catch {
      return MOCK_NOTIFICATIONS;
    }
  },

  async markAsRead(id: string): Promise<void> {
    try {
      await apiClient.put(`/notifications/${id}/read`);
    } catch {
      const n = MOCK_NOTIFICATIONS.find(item => item.id === id);
      if (n) n.isRead = true;
    }
  }
};
