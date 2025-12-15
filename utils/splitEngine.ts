
import { allocate, dinero, toSnapshot, Dinero, Currency } from 'dinero.js';
import { USD, IDR } from '@dinero.js/currencies';
import { Cents, CurrencyCode } from '../types';

export interface AllocationResult<TAmount> {
  recipientIndex: number;
  amount: Dinero<TAmount>;
}

/**
 * Validates ratios and allocates revenue using Dinero.js
 * Ensures that parts sum to whole exactly (distributing remainders).
 */
export function allocateRevenue<TAmount>(
  totalAmount: Dinero<TAmount>,
  ratios: number[]
): AllocationResult<TAmount>[] {
  const sumRatios = ratios.reduce((a, b) => a + b, 0);
  
  if (sumRatios !== 100) {
    throw new Error(`Ratios must sum to 100. Got ${sumRatios}`);
  }

  const allocations = allocate(totalAmount, ratios);

  return allocations.map((allocatedAmount, index) => ({
    recipientIndex: index,
    amount: allocatedAmount
  }));
}

/**
 * Adapter: Converts App BigInt Cents to Dinero Object
 * Note: Dinero v2 alpha default calculator uses 'number'. 
 * Safe integer limit is 9 quadrillion, sufficient for this demo.
 */
export const toDinero = (cents: Cents, currencyCode: CurrencyCode) => {
  const amount = Number(cents); // Convert BigInt to Number for Dinero Default Calculator
  
  let currency: Currency<number>;
  switch(currencyCode) {
    case CurrencyCode.USD: currency = USD; break;
    case CurrencyCode.IDR: currency = IDR; break;
    default: currency = USD;
  }

  return dinero({ amount, currency });
};

/**
 * Adapter: Converts Dinero Object back to App BigInt Cents
 */
export const fromDinero = (dineroObj: Dinero<number>): Cents => {
  const snapshot = toSnapshot(dineroObj);
  return BigInt(snapshot.amount);
};
