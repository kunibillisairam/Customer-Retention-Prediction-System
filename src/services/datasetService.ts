import { Customer, RiskLevel, CustomerStatus, SubscriptionPlan, ContractType, PaymentMethod } from '../types';
import { predictionService } from './predictionService';

const DATASET_STORAGE_KEY = 'app_user_dataset';

export const datasetService = {
  getDataset(): Customer[] {
    try {
      const saved = localStorage.getItem(DATASET_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  },

  setDataset(customers: Customer[]): void {
    try {
      localStorage.setItem(DATASET_STORAGE_KEY, JSON.stringify(customers));
      window.dispatchEvent(new CustomEvent('dataset-updated', { detail: customers }));
    } catch (err) {
      console.error('Failed to save dataset to localStorage:', err);
    }
  },

  clearDataset(): void {
    try {
      localStorage.removeItem(DATASET_STORAGE_KEY);
      window.dispatchEvent(new CustomEvent('dataset-updated', { detail: [] }));
    } catch (err) {
      console.error('Failed to clear dataset:', err);
    }
  },

  hasDataset(): boolean {
    return this.getDataset().length > 0;
  },

  async parseAndLoadCSV(csvText: string): Promise<Customer[]> {
    const lines = csvText.split(/\r?\n/).filter(line => line.trim() !== '');
    if (lines.length <= 1) {
      throw new Error('CSV file is empty or missing data rows.');
    }

    // Helper to parse CSV line respecting quotes
    const parseLine = (text: string) => {
      const result: string[] = [];
      let cell = '';
      let inQuotes = false;
      for (let i = 0; i < text.length; i++) {
        const char = text[i];
        if (char === '"' || char === "'") {
          inQuotes = !inQuotes;
        } else if (char === ',' && !inQuotes) {
          result.push(cell.trim().replace(/^["']|["']$/g, ''));
          cell = '';
        } else {
          cell += char;
        }
      }
      result.push(cell.trim().replace(/^["']|["']$/g, ''));
      return result;
    };

    const headers = parseLine(lines[0]).map(h => h.toLowerCase().replace(/[^a-z0-9]/g, ''));
    
    // Find column indexes
    const getIndex = (possibleNames: string[]) => {
      return headers.findIndex(h => possibleNames.some(p => h.includes(p)));
    };

    const idIdx = getIndex(['id', 'customerid', 'code']);
    const nameIdx = getIndex(['name', 'customername', 'user']);
    const emailIdx = getIndex(['email', 'mail']);
    const phoneIdx = getIndex(['phone', 'mobile', 'contact']);
    const planIdx = getIndex(['plan', 'subscription', 'package']);
    const contractIdx = getIndex(['contract', 'contracttype', 'term']);
    const paymentIdx = getIndex(['payment', 'paymentmethod', 'billingmethod']);
    const monthlyIdx = getIndex(['monthly', 'monthlycharges', 'charge', 'price']);
    const totalIdx = getIndex(['total', 'totalcharges']);
    const tenureIdx = getIndex(['tenure', 'tenuremonths', 'months']);
    const ticketsIdx = getIndex(['ticket', 'tickets', 'support']);
    const usageIdx = getIndex(['usage', 'hours', 'streaming']);
    const churnIdx = getIndex(['churn', 'status', 'cancelled']);

    const newCustomers: Customer[] = [];

    for (let i = 1; i < lines.length; i++) {
      const row = parseLine(lines[i]);
      if (row.length === 0 || row.every(c => c === '')) continue;

      const rawId = idIdx !== -1 && row[idIdx] ? row[idIdx] : `CUST-${1000 + i}`;
      const name = nameIdx !== -1 && row[nameIdx] ? row[nameIdx] : `Customer #${i}`;
      const email = emailIdx !== -1 && row[emailIdx] ? row[emailIdx] : `customer${i}@company.com`;
      const phone = phoneIdx !== -1 && row[phoneIdx] ? row[phoneIdx] : `+1 (555) ${100 + i}-${2000 + i}`;
      
      const rawPlan = planIdx !== -1 ? row[planIdx] : '';
      let subscriptionPlan: SubscriptionPlan = 'Standard';
      if (/basic/i.test(rawPlan)) subscriptionPlan = 'Basic';
      else if (/premium/i.test(rawPlan)) subscriptionPlan = 'Premium';
      else if (/enterprise/i.test(rawPlan)) subscriptionPlan = 'Enterprise';

      const rawContract = contractIdx !== -1 ? row[contractIdx] : '';
      let contractType: ContractType = 'Month-to-Month';
      if (/two|2/i.test(rawContract)) contractType = 'Two Year';
      else if (/one|1/i.test(rawContract)) contractType = 'One Year';

      const rawPayment = paymentIdx !== -1 ? row[paymentIdx] : '';
      let paymentMethod: PaymentMethod = 'Electronic Check';
      if (/credit/i.test(rawPayment)) paymentMethod = 'Credit Card';
      else if (/bank|transfer/i.test(rawPayment)) paymentMethod = 'Bank Transfer';
      else if (/mail/i.test(rawPayment)) paymentMethod = 'Mailed Check';
      else if (/upi/i.test(rawPayment)) paymentMethod = 'UPI';

      const monthlyCharges = monthlyIdx !== -1 && !isNaN(parseFloat(row[monthlyIdx])) ? parseFloat(row[monthlyIdx]) : 79.99;
      const tenureMonths = tenureIdx !== -1 && !isNaN(parseInt(row[tenureIdx])) ? parseInt(row[tenureIdx]) : 12;
      const totalCharges = totalIdx !== -1 && !isNaN(parseFloat(row[totalIdx])) ? parseFloat(row[totalIdx]) : monthlyCharges * tenureMonths;
      const supportTicketsCount = ticketsIdx !== -1 && !isNaN(parseInt(row[ticketsIdx])) ? parseInt(row[ticketsIdx]) : Math.floor(Math.random() * 5);
      const streamingUsageHours = usageIdx !== -1 && !isNaN(parseInt(row[usageIdx])) ? parseInt(row[usageIdx]) : Math.floor(20 + Math.random() * 100);

      // Compute churn risk probability dynamically using logic rules
      let riskScore = 20;
      if (contractType === 'Month-to-Month') riskScore += 35;
      else if (contractType === 'One Year') riskScore += 10;
      else riskScore -= 15;

      if (monthlyCharges > 90) riskScore += 20;
      if (tenureMonths < 12) riskScore += 18;
      if (supportTicketsCount > 3) riskScore += 22;
      if (paymentMethod === 'Electronic Check') riskScore += 12;
      if (streamingUsageHours < 15) riskScore += 15;

      const cancellationProbability = Math.min(Math.max(riskScore + (Math.random() * 6 - 3), 4.2), 96.8);
      
      let riskLevel: RiskLevel = 'LOW';
      let status: CustomerStatus = 'Active';
      
      const isChurnInCSV = churnIdx !== -1 && (/yes|true|1|cancelled|churn/i.test(row[churnIdx]));
      if (isChurnInCSV || cancellationProbability >= 70) {
        riskLevel = 'HIGH';
        status = isChurnInCSV ? 'Cancelled' : 'At Risk';
      } else if (cancellationProbability >= 40) {
        riskLevel = 'MEDIUM';
        status = 'Active';
      }

      newCustomers.push({
        id: rawId,
        name,
        email,
        phone,
        subscriptionPlan,
        contractType,
        paymentMethod,
        monthlyCharges: parseFloat(monthlyCharges.toFixed(2)),
        totalCharges: parseFloat(totalCharges.toFixed(2)),
        tenureMonths,
        status,
        riskLevel,
        cancellationProbability: parseFloat(cancellationProbability.toFixed(1)),
        joinDate: new Date(Date.now() - tenureMonths * 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        lastLoginDate: new Date(Date.now() - Math.floor(Math.random() * 10) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        supportTicketsCount,
        streamingUsageHours,
        deviceCount: Math.floor(1 + Math.random() * 5),
        paperlessBilling: true
      });
    }

    this.setDataset(newCustomers);
    return newCustomers;
  },

  downloadSampleCSV(): void {
    const csvContent = `Customer ID,Name,Email,Subscription Plan,Contract Type,Payment Method,Monthly Charges,Tenure Months,Support Tickets,Usage Hours
CUST-2001,Alex Morgan,alex.morgan@techcorp.com,Premium,Month-to-Month,Electronic Check,119.50,6,5,12
CUST-2002,Sophia Lin,sophia.lin@innovate.org,Enterprise,Two Year,Bank Transfer,299.00,24,1,180
CUST-2003,James Wilson,j.wilson@cloudspace.net,Standard,One Year,Credit Card,79.99,14,2,65
CUST-2004,Emily Taylor,emily.t@retailhub.com,Basic,Month-to-Month,Mailed Check,49.00,4,8,8
CUST-2005,Daniel Martinez,daniel.m@cybersec.io,Premium,One Year,Credit Card,129.00,18,3,110
CUST-2006,Rachel Adams,rachel.a@datasystems.com,Enterprise,Two Year,Bank Transfer,349.00,36,0,210
CUST-2007,Kevin Patel,kevin.p@nexus.in,Standard,Month-to-Month,Electronic Check,89.50,8,6,22
CUST-2008,Laura Gomez,laura.g@streamline.co,Basic,Month-to-Month,Electronic Check,55.00,2,7,10`;

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'sample_customer_churn_dataset.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
};
