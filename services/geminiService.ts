

import { GoogleGenAI, Type } from "@google/genai";
import { LedgerEntry, FinancialInsight, ReceiptData } from "../types";
import { formatCurrency } from "../utils/currency";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
const MODEL_NAME = 'gemini-2.5-flash';

// Note: suggestCategory is removed as categorization is now handled via Account Chart of Accounts logic in the backend.

export const analyzeFinances = async (entries: LedgerEntry[]): Promise<FinancialInsight[]> => {
  if (entries.length === 0) return [];

  // Serialize entries for the prompt
  const txData = entries.map(e => ({
    date: e.transactionDate.toISOString().split('T')[0],
    desc: e.description,
    amt: formatCurrency(e.amountCents, e.currency),
    debit: e.debitAccountId,
    credit: e.creditAccountId,
    ref: e.referenceType
  })).slice(-20);

  const prompt = `
    Analyze the following recent double-entry ledger transactions for a Fintech Payroll system.
    Identify anomalies (e.g., mismatched currencies, unusually high amounts) or business insights.
    
    Data: ${JSON.stringify(txData)}
    
    Return JSON object with key 'insights': array of {title, content, severity}.
  `;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            insights: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  content: { type: Type.STRING },
                  severity: { type: Type.STRING, enum: ['INFO', 'WARNING', 'CRITICAL'] }
                }
              }
            }
          }
        }
      }
    });

    const text = response.text;
    if (!text) return [];
    
    const data = JSON.parse(text);
    return data.insights || [];

  } catch (error) {
    console.error("Gemini analysis failed:", error);
    return [{
      title: "Analysis Unavailable",
      content: "Could not generate insights at this time.",
      severity: "INFO"
    }];
  }
};

export const chatWithFinances = async (message: string, entries: LedgerEntry[]): Promise<string> => {
  const context = entries.map(e => 
    `[${e.transactionDate.toLocaleDateString()}] ${e.description}: ${formatCurrency(e.amountCents, e.currency)} (Dr: ${e.debitAccountId} -> Cr: ${e.creditAccountId})`
  ).join('\n');

  const systemInstruction = `
    You are a Senior Fintech Accountant.
    You analyze double-entry ledger data.
    Context (Last 50 entries):
    ${context}
  `;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: message,
      config: {
        systemInstruction: systemInstruction,
      }
    });

    return response.text || "I couldn't process that request.";
  } catch (error) {
    console.error("Chat failed:", error);
    return "Service temporarily unavailable.";
  }
};

/**
 * Parses a receipt image using Gemini Vision capabilities.
 */
export const parseReceipt = async (imageFile: File): Promise<ReceiptData> => {
  const base64Data = await fileToGenerativePart(imageFile);
  
  const prompt = "Extract data from this receipt.";
  const systemInstruction = `You are an expert Optical Character Recognition (OCR) agent for Indonesian tax receipts. Input: An image of a receipt (JPE/PNG). Output: Strictly valid JSON. No markdown formatting. Schema: { "merchant_name": "string", "transaction_date": "YYYY-MM-DD", "total_amount": "number (integer, raw value)", "tax_amount": "number (integer, inferred if missing)", "currency": "IDR", "items": [ {"name": "string", "price": number} ], "category": "Food_Beverage | Transport | Equipment | Office" } Constraint: If the image is blurry, return {"error": "RETAKE_IMAGE"}`;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: {
        parts: [
          { inlineData: { mimeType: imageFile.type, data: base64Data } },
          { text: prompt }
        ]
      },
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
            type: Type.OBJECT,
            properties: {
                merchant_name: { type: Type.STRING, nullable: true },
                transaction_date: { type: Type.STRING, nullable: true },
                total_amount: { type: Type.INTEGER, nullable: true },
                tax_amount: { type: Type.INTEGER, nullable: true },
                currency: { type: Type.STRING, enum: ['IDR'], nullable: true },
                items: { 
                    type: Type.ARRAY, 
                    nullable: true,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            name: { type: Type.STRING },
                            price: { type: Type.NUMBER }
                        }
                    } 
                },
                category: { type: Type.STRING, enum: ['Food_Beverage', 'Transport', 'Equipment', 'Office'], nullable: true },
                error: { type: Type.STRING, nullable: true }
            }
        }
      }
    });

    const text = response.text;
    if (!text) return { error: "No response from AI" };
    
    return JSON.parse(text) as ReceiptData;

  } catch (error) {
    console.error("Receipt parsing failed:", error);
    return { error: "Failed to parse receipt image." };
  }
};

async function fileToGenerativePart(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
        const base64String = (reader.result as string).split(',')[1];
        resolve(base64String);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}