import { Customer, RiskLevel, CustomerStatus, SubscriptionPlan, ContractType, PaymentMethod } from '../types';
import { predictionService } from './predictionService';

const DATASET_STORAGE_KEY = 'app_user_dataset';

let inMemoryDataset: Customer[] = [];

// Hydrate from localStorage on initial script load
try {
  const stored = localStorage.getItem(DATASET_STORAGE_KEY);
  if (stored) {
    inMemoryDataset = JSON.parse(stored);
  }
} catch {
  inMemoryDataset = [];
}

export const datasetService = {
  getDataset(): Customer[] {
    if (inMemoryDataset.length === 0) {
      try {
        const stored = localStorage.getItem(DATASET_STORAGE_KEY);
        if (stored) {
          inMemoryDataset = JSON.parse(stored);
        }
      } catch {}
    }
    return inMemoryDataset;
  },

  setDataset(customers: Customer[]): void {
    inMemoryDataset = customers;
    
    // Save to localStorage safely (handling quota limits gracefully)
    try {
      localStorage.setItem(DATASET_STORAGE_KEY, JSON.stringify(customers));
    } catch (err) {
      console.warn('localStorage quota warning, caching first 2500 customer records locally:', err);
      try {
        localStorage.setItem(DATASET_STORAGE_KEY, JSON.stringify(customers.slice(0, 2500)));
      } catch {}
    }

    window.dispatchEvent(new CustomEvent('dataset-updated', { detail: customers }));
  },

  clearDataset(): void {
    inMemoryDataset = [];
    try {
      localStorage.removeItem(DATASET_STORAGE_KEY);
    } catch {}
    window.dispatchEvent(new CustomEvent('dataset-updated', { detail: [] }));
  },

  hasDataset(): boolean {
    return this.getDataset().length > 0;
  },

  async parseAndLoadCSV(csvText: string): Promise<Customer[]> {
    const lines = csvText.split(/\r?\n/).filter(line => line.trim() !== '');
    if (lines.length <= 1) {
      throw new Error('CSV file is empty or missing data rows.');
    }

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
    const genderIdx = getIndex(['gender', 'sex']);
    const seniorIdx = getIndex(['senior', 'seniorcitizen']);
    const partnerIdx = getIndex(['partner']);
    const depIdx = getIndex(['dependent', 'dependents']);

    const rawRows: any[] = [];
    const baseCustomers: Customer[] = [];

    for (let i = 1; i < lines.length; i++) {
      const row = parseLine(lines[i]);
      if (row.length === 0 || row.every(c => c === '')) continue;

      const rawId = idIdx !== -1 && row[idIdx] ? row[idIdx] : `CUST-${1000 + i}`;
      const name = nameIdx !== -1 && row[nameIdx] ? row[nameIdx] : `Customer #${i}`;
      const email = emailIdx !== -1 && row[emailIdx] ? row[emailIdx] : `customer${i}@company.com`;
      const phone = phoneIdx !== -1 && row[phoneIdx] ? row[phoneIdx] : `+1 (555) ${100 + (i % 900)}-${2000 + (i % 8000)}`;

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
      const supportTicketsCount = ticketsIdx !== -1 && !isNaN(parseInt(row[ticketsIdx])) ? parseInt(row[ticketsIdx]) : 2;
      const streamingUsageHours = usageIdx !== -1 && !isNaN(parseInt(row[usageIdx])) ? parseInt(row[usageIdx]) : 45;

      const gender = genderIdx !== -1 ? row[genderIdx] : 'Female';
      const seniorCitizen = seniorIdx !== -1 ? (row[seniorIdx] === '1' || /true|yes/i.test(row[seniorIdx])) : false;
      const partner = partnerIdx !== -1 ? (/true|yes/i.test(row[partnerIdx])) : true;
      const dependents = depIdx !== -1 ? (/true|yes/i.test(row[depIdx])) : false;
      const isChurnInCSV = churnIdx !== -1 && (/yes|true|1|cancelled|churn/i.test(row[churnIdx]));

      rawRows.push({
        id: rawId,
        name,
        gender,
        seniorCitizen,
        partner,
        dependents,
        tenureMonths,
        subscriptionPlan,
        contractType,
        paymentMethod,
        monthlyCharges,
        totalCharges,
        supportTickets: supportTicketsCount,
        usageHours: streamingUsageHours,
        isChurnInCSV
      });

      let riskScore = 20;
      if (contractType === 'Month-to-Month') riskScore += 35;
      if (monthlyCharges > 80) riskScore += 20;
      if (tenureMonths < 12) riskScore += 18;

      const cancellationProbability = Math.min(Math.max(riskScore, 5.0), 95.0);
      const riskLevel: RiskLevel = cancellationProbability >= 70 ? 'HIGH' : (cancellationProbability >= 40 ? 'MEDIUM' : 'LOW');
      const status: CustomerStatus = isChurnInCSV ? 'Cancelled' : (riskLevel === 'HIGH' ? 'At Risk' : 'Active');

      baseCustomers.push({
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
        cancellationProbability,
        joinDate: new Date(Date.now() - tenureMonths * 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        lastLoginDate: new Date(Date.now() - Math.floor(Math.random() * 10) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        supportTicketsCount,
        streamingUsageHours,
        deviceCount: 3,
        paperlessBilling: true
      });
    }

    // Save full dataset into memory & localStorage immediately so UI isn't blocked
    this.setDataset(baseCustomers);

    // Run batch predictions in chunks of 500 so we can stream progress
    const CHUNK_SIZE = 500;
    let processedCount = 0;
    
    // We intentionally don't await this so the modal can return and UI can stream
    (async () => {
      try {
        for (let i = 0; i < rawRows.length; i += CHUNK_SIZE) {
          const chunk = rawRows.slice(i, i + CHUNK_SIZE);
          const batchRes = await predictionService.batchPredictCSV(chunk);
          
          if (batchRes && Array.isArray(batchRes.results)) {
            for (let j = 0; j < batchRes.results.length; j++) {
              const item = batchRes.results[j];
              const baseIdx = i + j;
              if (item && baseCustomers[baseIdx]) {
                baseCustomers[baseIdx].cancellationProbability = item.cancellationProbability;
                baseCustomers[baseIdx].riskLevel = item.riskLevel;
                if (baseCustomers[baseIdx].status !== 'Cancelled') {
                  baseCustomers[baseIdx].status = item.riskLevel === 'HIGH' ? 'At Risk' : 'Active';
                }
              }
            }
            
            // Save incrementally
            this.setDataset([...baseCustomers]);
          }
          
          processedCount += chunk.length;
          const progress = Math.min(Math.round((processedCount / rawRows.length) * 100), 100);
          
          // Emit progress event for UI to consume
          window.dispatchEvent(new CustomEvent('dataset-upload-progress', { 
            detail: { progress, total: rawRows.length, processed: processedCount } 
          }));
        }
      } catch (err) {
        console.warn('Batch ML prediction background stream error:', err);
      }
    })();

    return baseCustomers;
  },

  downloadSampleCSV(): void {
    const csvContent = `customerID,gender,SeniorCitizen,Partner,Dependents,tenure,PhoneService,MultipleLines,InternetService,OnlineSecurity,OnlineBackup,DeviceProtection,TechSupport,StreamingTV,StreamingMovies,Contract,PaperlessBilling,PaymentMethod,MonthlyCharges,TotalCharges,Churn
7590-VHVEG,Female,0,Yes,No,1,No,No phone service,DSL,No,Yes,No,No,No,No,Month-to-month,Yes,Electronic check,29.85,29.85,No
5575-GNVDE,Male,0,No,No,34,Yes,No,DSL,Yes,No,Yes,No,No,No,One year,No,Mailed check,56.95,1889.5,No
3668-QPYBK,Male,0,No,No,2,Yes,No,DSL,Yes,Yes,No,No,No,No,Month-to-month,Yes,Mailed check,53.85,108.15,Yes
7795-CFOCW,Male,0,No,No,45,No,No phone service,DSL,Yes,No,Yes,Yes,No,No,One year,No,Bank transfer (automatic),42.3,1840.75,No
9237-HQJPM,Female,0,No,No,2,Yes,No,Fiber optic,No,No,No,No,No,No,Month-to-month,Yes,Electronic check,70.7,151.65,Yes
9305-CDSKC,Female,0,No,No,8,Yes,Yes,Fiber optic,No,No,Yes,No,Yes,Yes,Month-to-month,Yes,Electronic check,99.65,820.5,Yes`;

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'WA_Fn-UseC_-Telco-Customer-Churn.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
};
