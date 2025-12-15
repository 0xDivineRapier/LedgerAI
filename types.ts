

/**
 * Represents currency in smallest unit (cents).
 * Using BigInt to avoid floating point errors typical in JS numbers.
 */
export type Cents = bigint;

export enum UserRole {
  EMPLOYER = 'EMPLOYER',
  FREELANCER = 'FREELANCER',
  ADMIN = 'ADMIN'
}

export enum KycStatus {
  PENDING = 'PENDING',
  VERIFIED = 'VERIFIED',
  REJECTED = 'REJECTED',
  TIER_1 = 'TIER_1',
  TIER_2 = 'TIER_2'
}

export enum AccountType {
  ASSET = 'ASSET',
  LIABILITY = 'LIABILITY',
  EQUITY = 'EQUITY',
  REVENUE = 'REVENUE',
  EXPENSE = 'EXPENSE'
}

export enum CurrencyCode {
  USD = 'USD',
  IDR = 'IDR',
  SGD = 'SGD',
  USDC = 'USDC'
}

export enum BlockchainNetwork {
  ETHEREUM = 'ETHEREUM',
  POLYGON = 'POLYGON',
  SOLANA = 'SOLANA'
}

export enum InvoiceStatus {
  DRAFT = 'DRAFT',
  ISSUED = 'ISSUED',
  PAID = 'PAID',
  VOID = 'VOID',
  OVERDUE = 'OVERDUE'
}

export interface User {
  id: string;
  email: string;
  role: UserRole;
  kycStatus: KycStatus;
  xenditForUserId?: string;
  walletAddress?: string;
  fullName: string;
}

export interface Account {
  id: string;
  userId?: string; // Null for system accounts
  name: string;
  type: AccountType;
  currency: CurrencyCode;
  balanceCents: Cents;
}

export interface Project {
  id: string;
  employerId: string;
  name: string;
  description: string;
  isActive: boolean;
}

export interface Split {
  id: string;
  projectId: string;
  recipientUserId: string;
  percentageBps: number; // 10000 = 100%
}

export interface Invoice {
  id: string;
  projectId: string;
  externalPayerDetails: {
    name: string;
    email: string;
  };
  amountCents: Cents;
  currency: CurrencyCode;
  status: InvoiceStatus;
  dueDate: Date;
  xenditInvoiceId?: string;
}

export interface LedgerEntry {
  id: string;
  debitAccountId: string;
  creditAccountId: string;
  amountCents: Cents;
  currency: CurrencyCode;
  description: string;
  referenceType: string;
  referenceId?: string;
  transactionDate: Date;
  tags?: string[];
}

export interface FinancialInsight {
  title: string;
  content: string;
  severity: 'INFO' | 'WARNING' | 'CRITICAL';
}

export interface ReceiptItem {
  name: string;
  price: number;
}

export interface ReceiptData {
  merchant_name?: string;
  transaction_date?: string;
  total_amount?: number;
  tax_amount?: number;
  currency?: 'IDR';
  items?: ReceiptItem[];
  category?: 'Food_Beverage' | 'Transport' | 'Equipment' | 'Office';
  error?: string; // For "RETAKE_IMAGE"
}

// UI specific state interfaces
export interface State {
  currentUser: User | null;
  accounts: Record<string, Account>;
  projects: Project[];
  invoices: Invoice[];
  ledger: LedgerEntry[];
  isProcessing: boolean;
}

export type Action =
  | { type: 'SET_USER'; payload: User }
  | { type: 'ADD_INVOICE'; payload: Invoice }
  | { type: 'ADD_LEDGER_ENTRY'; payload: LedgerEntry }
  | { type: 'UPDATE_ACCOUNT_BALANCE'; payload: { accountId: string; delta: Cents; isCredit: boolean } }
  | { type: 'UPDATE_ENTRY_TAGS'; payload: { entryId: string; tags: string[] } };