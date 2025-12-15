# ⚡ Smart Payroll

**The Financial Operating System for the Ledger-First Era.**

Built with **React 19**, **TypeScript**, and **Google Gemini 2.5**.

---

## 🧐 Why Smart Payroll?

Most financial dashboards are just lists of numbers. Smart Payroll is different. It enforces **Double-Entry Bookkeeping** logic at the application state level ensuring **ACID-like** transaction integrity.

- **No Floating Point Errors**: We use `BigInt` for everything. $10.00 is stored as `1000n` cents.
- **Ledger Integrity**: Funds flow strictly from *Credit* to *Debit*. The accounting equation (`Assets = Liabilities + Equity`) is always balanced.
- **AI as a Colleague**: The AI doesn't just chat; it audits your ledger for fraud, anomalies, and parses physical receipts into structured JSON.

## ✨ Key Features

### 🏦 Financial Core
- **Ledger Table**: A real-time view of debits and credits with filtering and tagging.
- **Revenue Splits**: Automate agency/marketplace commissions (e.g., 90% to Talent, 10% to Platform).
- **Multi-Currency**: Native support for USD, IDR, and USDC.

### 🤖 AI Powered (Gemini 2.5)
- **Receipt OCR**: Upload a photo of a receipt, get structured JSON back (Merchant, Tax, Line Items). It even handles blurry images.
- **Forensic Auditor**: Automatically flags duplicate payments, unusual timestamps, or suspicious high-value transfers.
- **Natural Language Query**: Ask "How much did we spend on AWS last month?" and get an answer based on ledger data.

### 🌍 Cross-Border Payments
- **Stablecoin Payouts**: Pay contractors in USDC via Ethereum, Polygon, or Solana.
- **Smart Network Selector**: Visual interface for selecting blockchain networks with real-time gas fee estimation and arrival times.

## 🛠️ Tech Stack

| Component | Tech |
|-----------|------|
| **Framework** | React 19 + Vite |
| **Language** | TypeScript (Strict Mode) |
| **Styling** | Tailwind CSS + Lucide Icons |
| **AI Model** | Google Gemini 2.5 Flash |
| **State** | `useReducer` + Context |
| **Math** | `BigInt` + `Dinero.js` logic |

## 🚀 Quick Start

1. **Clone & Install**
   ```bash
   npm install
   ```

2. **Configure API Key**
   Ensure `process.env.API_KEY` is set for Google GenAI features to work.

3. **Run**
   ```bash
   npm start
   ```

## 📐 Architecture Highlights

### The "Cents" Pattern
To prevent JavaScript floating-point math errors (e.g., `0.1 + 0.2 = 0.300000004`), we store all values as integers representing the smallest currency unit.

```ts
// ❌ Bad
const price = 10.99;

// ✅ Good (Smart Payroll)
const priceCents = 1099n;
```

### Double Entry Schema
Every transaction in the system is a `LedgerEntry`.

```ts
interface LedgerEntry {
  id: string;
  debitAccountId: string;  // Where money goes (increases Assets/Expenses)
  creditAccountId: string; // Where money comes from (increases Liab/Revenue)
  amountCents: bigint;
  currency: CurrencyCode;
  transactionDate: Date;
}
```

## 📜 License
MIT © 2024 Smart Payroll Inc.