# Subscription Cancellation Prediction System 🎯

An enterprise-grade, internal B2B Machine Learning platform designed for Business Analysts, Retention Managers, Customer Success teams, and CRM Specialists to proactively identify customer subscription cancellation risks across digital services (Netflix, Spotify, JioHotstar, SaaS platforms, Cloud Services, and Online Learning platforms).

![System Architecture](https://img.shields.io/badge/Architecture-React_%2B_TypeScript_%2B_FastAPI-6366F1?style=for-the-badge)
![ML Engine](https://img.shields.io/badge/ML_Engine-Random_Forest_%2B_Neural_Net-10B981?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Production_Ready-F59E0B?style=for-the-badge)

---

## 🚀 Key Features & Capability Matrix

### 1. ⚡ Machine Learning Cancellation Predictor
- **Single Form Prediction**: Input customer parameters (contract type, tenure, monthly charges, support tickets, usage hours) to receive instant ML risk inference.
- **Batch CSV Dataset Upload**: Process up to 10,000 customer accounts simultaneously via CSV upload with downloadable sample templates and batch export.
- **Rich Risk Output**: Outputs exact **Cancellation Probability (%)**, **Confidence Score (%)**, **Risk Level Badge**, **Gauge Meter**, **Top Contributing Factors with Risk Weights**, and **AI Business Recommendations**.

### 2. 📊 Business Dashboard & Analytics
- **6 Core Business KPIs**: Total Customers, Active Subscribers, High Risk Customers, Monthly Revenue, Retention Rate, Cancellation Rate.
- **Interactive Recharts**:
  - Monthly Revenue vs Estimated Churn Loss Trend
  - Cancellation by Contract Type (Month-to-Month vs 1-Year/2-Year)
  - Cancellation by Payment Method (Electronic Check vs Auto-pay)
  - Churn Risk Rate by Subscription Plan
  - ML Feature Importance Weights (Contract, Tenure, Charges, Support Tickets)

### 3. 👥 Customer Management & Onboarding
- **Search & Advanced Filters**: Filter by Plan, Contract, Risk Level, and Status.
- **Multi-step Onboarding Wizard**: Section A (Personal), Section B (Subscription), Section C (Usage), Section D (Billing).
- **Customer Profile View**: Usage breakdown, prediction history table, cancellation risk gauge, business recommendations.

### 4. 🧠 ML Model Performance Comparison Matrix
- Side-by-side evaluation of **Logistic Regression**, **Decision Tree**, **Random Forest Classifier** (Best Model), and **Deep Neural Network (MLP)** across Accuracy, Precision, Recall, F1 Score, ROC AUC, and Inference Latency.

### 5. 📄 Reports, Notifications & System Settings
- **Executive Reports**: Download PDF & Excel summary reports.
- **Notification Feed**: Categorized high-risk alerts, campaign triggers, and system logs.
- **FastAPI Endpoint Config**: Configured with Axios service layers ready for seamless FastAPI REST backend integration.

---

## 🛠️ Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend Framework** | React 19 + TypeScript |
| **Build Tool & Bundler** | Vite 6 |
| **Styling System** | Custom Glassmorphism CSS + Theme Tokens |
| **Routing** | React Router v7 |
| **HTTP Client** | Axios (FastAPI REST API Ready) |
| **Form Handling** | React Hook Form |
| **Animations** | Framer Motion |
| **Data Visualization** | Recharts |
| **Icons** | Lucide Icons |
| **Backend Integration Target** | FastAPI (Python) + MongoDB |

---

## 📁 Repository Directory Structure

```
src/
├── components/
│   ├── ui/               # KpiCard, RiskBadge, RiskMeterGauge, Skeleton, Toast
│   └── common/           # GlobalSearch, NotificationDrawer
├── pages/
│   ├── Landing/          # Hero, System Overview, Features, Tech Stack, Login CTA
│   ├── Login/            # Employee & Admin Tabs, Forgot Password, Remember Me
│   ├── Dashboard/        # 6 Business KPIs, 5 Recharts Graphs, Recent Predictions
│   ├── Customers/        # Customer List Data Table, Add Customer Wizard, Customer Details
│   ├── Prediction/       # Input Parameter Form, CSV Batch Upload, Prediction Result Card
│   ├── Analytics/        # Business Churn Charts & ML Feature Importance
│   ├── MlModels/         # Model Performance Comparison Matrix
│   ├── Reports/          # Prediction & Monthly Reports (PDF/Excel Export)
│   ├── Notifications/    # Alert Feeds by Category & Severity
│   ├── Settings/         # Profile, Dark/Light Mode, Security, FastAPI Endpoints
│   ├── About/            # Workflow, System Objective, Tech Stack Details
│   └── Help/             # FAQs, Docs & Feedback Ticket System
├── layouts/
│   ├── MainLayout.tsx    # Collapsible Sidebar & Top Navigation Bar
│   └── AuthLayout.tsx    # Public Auth & Landing Background Wrapper
├── services/
│   ├── api.ts            # Axios Instance with Base URL & Interceptors
│   ├── customerService.ts# REST endpoints: GET/POST/PUT/DELETE /customers
│   ├── predictionService.ts# REST endpoint: POST /predict & POST /predict/batch-csv
│   ├── analyticsService.ts # REST endpoints: GET /dashboard, GET /analytics
│   ├── reportService.ts  # REST endpoint: GET /reports
│   ├── modelService.ts   # REST endpoint: GET /models/comparison
│   └── notificationService.ts # REST endpoint: GET /notifications
├── types/                # Complete TypeScript Model Definitions
├── utils/                # Number, Currency, and Risk Color formatters
├── App.tsx               # Full Application Routes
└── main.tsx              # React Entry Point
```

---

## 💻 Getting Started Locally

### 1. Clone & Install Dependencies
```bash
git clone https://github.com/kunibillisairam/Subscription-Cancellation-Prediction-System.git
cd Subscription-Cancellation-Prediction-System
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build Production Bundle
```bash
npm run build
```

---

## 🔗 FastAPI Backend Integration

All service modules in `src/services/` are API-ready. To route API requests to your Python FastAPI server:
1. Create a `.env` file in the root directory:
   ```env
   VITE_API_URL=http://localhost:8000/api
   ```
2. The frontend will automatically route requests to FastAPI endpoints (`POST /predict`, `GET /customers`, `GET /analytics`, etc.).

---

## 📸 Screenshots

### Dashboard
![Dashboard](screenshorts/DashBoard.png)

### Machine Learning Model
![Machine Learning Model](<screenshorts/Machine Learning Model.png>)

### Customer Churn
![Customer Churn](screenshorts/customer_churn.png)
