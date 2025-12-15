

import { Account, AccountType, CurrencyCode, LedgerEntry, Project, Invoice, InvoiceStatus, User, UserRole, KycStatus } from '../types';

const generateId = () => Math.random().toString(36).substr(2, 9);

// --- User ---
export const DUMMY_USER: User = {
  id: 'user_employer_1',
  email: 'finance@acme-fintech.com',
  role: UserRole.EMPLOYER,
  kycStatus: KycStatus.VERIFIED,
  xenditForUserId: 'xen_platform_123',
  fullName: 'Acme Fintech Solutions Ltd.',
  walletAddress: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F'
};

// --- Dummy Freelancers ---
export const DUMMY_FREELANCERS: User[] = [
  {
    id: 'user_freelancer_1',
    email: 'alice.dev@example.com',
    role: UserRole.FREELANCER,
    kycStatus: KycStatus.VERIFIED,
    xenditForUserId: 'xen_user_alice',
    fullName: 'Alice Developer',
    walletAddress: '0x32Be343B94f860124dC4fEe278FDCBD38C102D88'
  },
  {
    id: 'user_freelancer_2',
    email: 'bob.design@example.com',
    role: UserRole.FREELANCER,
    kycStatus: KycStatus.TIER_1,
    xenditForUserId: 'xen_user_bob',
    fullName: 'Bob Designer',
    walletAddress: '0x887E56EB24F4426A59740523C6E4193231498144'
  },
  {
    id: 'user_freelancer_3',
    email: 'charlie.pm@example.com',
    role: UserRole.FREELANCER,
    kycStatus: KycStatus.PENDING,
    xenditForUserId: 'xen_user_charlie',
    fullName: 'Charlie Manager',
    walletAddress: 'SOL_9j28...982j' // Solana style mock
  },
  {
    id: 'user_freelancer_4',
    email: 'david.ops@example.com',
    role: UserRole.FREELANCER,
    kycStatus: KycStatus.REJECTED,
    xenditForUserId: 'xen_user_david',
    fullName: 'David DevOps'
  }
];

// --- Accounts ---
// A standard Chart of Accounts for a Tech Agency
export const DUMMY_ACCOUNTS: Record<string, Account> = {
  'acct_asset_cash_usd': {
    id: 'acct_asset_cash_usd',
    userId: 'user_employer_1',
    name: 'Silicon Valley Bank (Checking)',
    type: AccountType.ASSET,
    currency: CurrencyCode.USD,
    balanceCents: 12543000n // $125,430.00
  },
  'acct_asset_cash_idr': {
    id: 'acct_asset_cash_idr',
    userId: 'user_employer_1',
    name: 'BCA Corporate (IDR)',
    type: AccountType.ASSET,
    currency: CurrencyCode.IDR,
    balanceCents: 45000000000n // Rp 450.000.000
  },
  'acct_asset_usdc_treasury': {
    id: 'acct_asset_usdc_treasury',
    userId: 'user_employer_1',
    name: 'Circle Mint Treasury (USDC)',
    type: AccountType.ASSET,
    currency: CurrencyCode.USDC,
    balanceCents: 5000000n // 50,000.00 USDC
  },
  'acct_rev_consulting': {
    id: 'acct_rev_consulting',
    name: 'Revenue - Consulting Services',
    type: AccountType.REVENUE,
    currency: CurrencyCode.USD,
    balanceCents: 8500000n // $85,000.00
  },
  'acct_rev_subscription': {
    id: 'acct_rev_subscription',
    name: 'Revenue - SaaS Subscriptions',
    type: AccountType.REVENUE,
    currency: CurrencyCode.USD,
    balanceCents: 4200000n // $42,000.00
  },
  'acct_exp_payroll': {
    id: 'acct_exp_payroll',
    name: 'Expense - Contractor Payouts',
    type: AccountType.EXPENSE,
    currency: CurrencyCode.USD,
    balanceCents: 3200000n // $32,000.00
  },
  'acct_exp_software': {
    id: 'acct_exp_software',
    name: 'Expense - Software & Cloud',
    type: AccountType.EXPENSE,
    currency: CurrencyCode.USD,
    balanceCents: 450000n // $4,500.00
  },
  'acct_equity_capital': {
    id: 'acct_equity_capital',
    name: 'Owner Capital',
    type: AccountType.EQUITY,
    currency: CurrencyCode.USD,
    balanceCents: 10000000n // $100,000.00
  },
  'acct_liab_tax': {
    id: 'acct_liab_tax',
    name: 'Tax Payable',
    type: AccountType.LIABILITY,
    currency: CurrencyCode.USD,
    balanceCents: 150000n // $1,500.00
  }
};

// --- Projects ---
export const DUMMY_PROJECTS: Project[] = [
  { id: 'proj_alpha', employerId: 'user_employer_1', name: 'NeoBank Mobile App', description: 'React Native Development', isActive: true },
  { id: 'proj_beta', employerId: 'user_employer_1', name: 'Crypto Exchange Web', description: 'Next.js Frontend', isActive: true },
  { id: 'proj_gamma', employerId: 'user_employer_1', name: 'Legacy System Migration', description: 'Java Spring Boot', isActive: false }
];

// --- Invoices ---
const now = new Date();
const daysAgo = (days: number) => new Date(now.getTime() - days * 24 * 60 * 60 * 1000);

export const DUMMY_INVOICES: Invoice[] = [
  {
    id: 'inv_001',
    projectId: 'proj_alpha',
    externalPayerDetails: { name: 'Global Corp', email: 'ap@globalcorp.com' },
    amountCents: 1500000n, // $15,000
    currency: CurrencyCode.USD,
    status: InvoiceStatus.PAID,
    dueDate: daysAgo(15),
  },
  {
    id: 'inv_002',
    projectId: 'proj_beta',
    externalPayerDetails: { name: 'Startup Inc', email: 'founder@startup.io' },
    amountCents: 850000n, // $8,500
    currency: CurrencyCode.USD,
    status: InvoiceStatus.OVERDUE,
    dueDate: daysAgo(2),
  },
  {
    id: 'inv_003',
    projectId: 'proj_alpha',
    externalPayerDetails: { name: 'Global Corp', email: 'ap@globalcorp.com' },
    amountCents: 1500000n, // $15,000
    currency: CurrencyCode.USD,
    status: InvoiceStatus.ISSUED,
    dueDate: daysAgo(-10), // Due in 10 days
  },
  {
    id: 'inv_004',
    projectId: 'proj_gamma',
    externalPayerDetails: { name: 'MegaBank', email: 'billing@megabank.com' },
    amountCents: 2200000n, // $22,000
    currency: CurrencyCode.USD,
    status: InvoiceStatus.DRAFT,
    dueDate: daysAgo(-30),
  }
];

// --- Ledger History Generator ---
const generateLedgerHistory = (): LedgerEntry[] => {
  const entries: LedgerEntry[] = [];
  
  // 1. Initial Capital Injection (60 days ago)
  entries.push({
    id: 'txn_init_cap',
    debitAccountId: 'acct_asset_cash_usd',
    creditAccountId: 'acct_equity_capital',
    amountCents: 10000000n, // $100k
    currency: CurrencyCode.USD,
    description: 'Initial Capital Injection',
    referenceType: 'CAPITAL_DEPOSIT',
    transactionDate: daysAgo(60),
    tags: ['equity', 'startup']
  });

  // 2. Cloud Server Costs (Monthly) - 45 days ago
  entries.push({
    id: 'txn_aws_jan',
    debitAccountId: 'acct_exp_software',
    creditAccountId: 'acct_asset_cash_usd',
    amountCents: 21500n, // $215.00
    currency: CurrencyCode.USD,
    description: 'AWS Cloud Infrastructure',
    referenceType: 'CARD_PAYMENT',
    transactionDate: daysAgo(45),
    tags: ['opex', 'aws']
  });

  // 3. Project Alpha Milestone 1 Payment (30 days ago)
  entries.push({
    id: 'txn_inv_001_pay',
    debitAccountId: 'acct_asset_cash_usd',
    creditAccountId: 'acct_rev_consulting',
    amountCents: 1500000n, // $15,000.00
    currency: CurrencyCode.USD,
    description: 'Inv #001 Payment - Global Corp',
    referenceType: 'INVOICE_PAYMENT',
    referenceId: 'inv_001',
    transactionDate: daysAgo(30),
    tags: ['revenue', 'global-corp']
  });

  // 4. Contractor Payout (Split) - 28 days ago
  entries.push({
    id: 'txn_payout_alice',
    debitAccountId: 'acct_exp_payroll',
    creditAccountId: 'acct_asset_cash_usd',
    amountCents: 1200000n, // $12,000.00
    currency: CurrencyCode.USD,
    description: 'Freelancer Payout - Alice Dev',
    referenceType: 'DISBURSEMENT',
    transactionDate: daysAgo(28),
    tags: ['payroll', 'contractor']
  });

  // 5. Software Licenses - 15 days ago
  entries.push({
    id: 'txn_software_adobe',
    debitAccountId: 'acct_exp_software',
    creditAccountId: 'acct_asset_cash_usd',
    amountCents: 5400n, // $54.00
    currency: CurrencyCode.USD,
    description: 'Adobe Creative Cloud',
    referenceType: 'CARD_PAYMENT',
    transactionDate: daysAgo(15),
    tags: ['opex', 'software']
  });

  // 6. SaaS Revenue - 5 days ago
  entries.push({
    id: 'txn_saas_stripe_payout',
    debitAccountId: 'acct_asset_cash_usd',
    creditAccountId: 'acct_rev_subscription',
    amountCents: 425000n, // $4,250.00
    currency: CurrencyCode.USD,
    description: 'Stripe Weekly Payout',
    referenceType: 'STRIPE_PAYOUT',
    transactionDate: daysAgo(5),
    tags: ['revenue', 'recurring']
  });

   // 7. Recent Cloud Bill - 2 days ago
   entries.push({
    id: 'txn_aws_feb',
    debitAccountId: 'acct_exp_software',
    creditAccountId: 'acct_asset_cash_usd',
    amountCents: 23000n, // $230.00
    currency: CurrencyCode.USD,
    description: 'AWS Cloud Infrastructure',
    referenceType: 'CARD_PAYMENT',
    transactionDate: daysAgo(2),
    tags: ['opex', 'aws']
  });

  // 8. IDR Deposit (Conversion) - Today
  entries.push({
    id: 'txn_fx_deposit',
    debitAccountId: 'acct_asset_cash_idr', // Manual entry representing value in books
    creditAccountId: 'acct_equity_capital', // Simplified for demo
    amountCents: 45000000000n, // 450 Million IDR
    currency: CurrencyCode.IDR,
    description: 'Local Capital Deposit (Jakarta Branch)',
    referenceType: 'BANK_TRANSFER',
    transactionDate: new Date(),
    tags: ['capital', 'fx']
  });

  // 9. Crypto Treasury Deposit - 5 days ago
  entries.push({
    id: 'txn_crypto_deposit',
    debitAccountId: 'acct_asset_usdc_treasury',
    creditAccountId: 'acct_equity_capital',
    amountCents: 5000000n, // 50,000 USDC
    currency: CurrencyCode.USDC,
    description: 'Treasury Deposit (Circle Mint)',
    referenceType: 'BLOCKCHAIN_MINT',
    transactionDate: daysAgo(5),
    tags: ['crypto', 'treasury', 'ethereum']
  });

  return entries.sort((a, b) => b.transactionDate.getTime() - a.transactionDate.getTime());
};

export const DUMMY_LEDGER = generateLedgerHistory();