
import { Cents, CurrencyCode } from '../types';

/**
 * Parses a string representation of currency into BigInt cents.
 */
export const parseCurrency = (amountStr: string): Cents => {
  const cleanStr = amountStr.replace(/[$,\s]/g, '');
  const validFormat = /^-?\d+(\.\d{0,2})?$/;
  
  if (!validFormat.test(cleanStr)) {
     return 0n;
  }

  const [integerPart, fractionalPart = ''] = cleanStr.split('.');
  const paddedFraction = fractionalPart.padEnd(2, '0').slice(0, 2);
  const totalString = `${integerPart}${paddedFraction}`;
  
  try {
    return BigInt(totalString);
  } catch (e) {
    console.error("Failed to parse currency", e);
    return 0n;
  }
};

/**
 * Formats Cents (BigInt) into a display string with Currency Code.
 */
export const formatCurrency = (amount: Cents, currency: CurrencyCode = CurrencyCode.USD): string => {
  const isNegative = amount < 0n;
  const absoluteAmount = isNegative ? -amount : amount;
  
  const amountStr = absoluteAmount.toString();
  const paddedStr = amountStr.padStart(3, '0');
  
  const integerPart = paddedStr.slice(0, -2);
  const fractionalPart = paddedStr.slice(-2);
  
  const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  
  let symbol = '$';
  if (currency === CurrencyCode.IDR) symbol = 'Rp';
  if (currency === CurrencyCode.USDC) symbol = ''; // USDC usually shown with suffix
  
  const result = `${isNegative ? '-' : ''}${symbol}${formattedInteger}.${fractionalPart}`;
  
  if (currency === CurrencyCode.USDC) {
      return `${result} USDC`;
  }
  
  return `${result} ${currency}`;
};

/**
 * Converts Basis Points to Percentage String.
 * 2050 bps -> "20.50%"
 */
export const formatBps = (bps: number): string => {
  return (bps / 100).toFixed(2) + '%';
};