import { GoogleGenAI, GenerateContentResponse } from '@google/genai';
import { Transaction } from '../types';
const apiKey=import.meta.env.VITE_API_KEY

if (apiKey) {
  // In a real app, you'd want to handle this more gracefully.
  // For this context, we'll alert the developer.
  console.error("API_KEY environment variable not set!");
}

const ai = new GoogleGenAI({ apiKey: apiKey});

export const getBudgetAdvice = async (
  query: string,
  transactions: Transaction[]
): Promise<string> => {
  if (!process.env.API_KEY) {
    return Promise.resolve("Error: API_KEY is not configured. Please contact support.");
  }
  
  const model = 'gemini-2.5-flash';

  const transactionSummary = transactions.map(t => 
    `${t.date.split('T')[0]}: ${t.type === 'income' ? '+' : '-'}$${t.amount.toFixed(2)} for ${t.description} ${t.category ? `(${t.category})` : ''}`
  ).join('\n');

  const prompt = `
    You are a friendly and helpful financial assistant for a budget tracking app. 
    Your role is to provide clear, concise, and actionable advice based on the user's transaction data and their specific question.
    Analyze the following transaction data and then answer the user's query.

    **Transaction Data:**
    ${transactionSummary}
    
    ---

    **User Query:** "${query}"
    
    ---
    
    **Instructions:**
    1.  Keep your response helpful and easy to understand.
    2.  Use the provided transaction data to give specific, data-driven insights.
    3.  If the user asks for suggestions, provide a few bullet points.
    4.  Do not invent transactions or data not present in the list.
    5.  Be positive and encouraging. Keep responses under 150 words.
  `;

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
        model: model,
        contents: prompt
    });

    const text = response.text;
    if (!text) {
        throw new Error("Received an empty response from Gemini API.");
    }
    return text;

  } catch (error) {
    console.error("Gemini API call failed:", error);
    // Provide a user-friendly error message
    if (error instanceof Error && error.message.includes('API key not valid')) {
       return "There seems to be an issue with the API configuration. Please try again later.";
    }
    return "I'm sorry, I'm having trouble analyzing your budget right now. Please check your connection and try again.";
  }
};