
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { SYSTEM_INSTRUCTION } from "../constants";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  private cleanResponse(text: string): string {
    // Robustly remove double asterisks, single asterisks, and markdown-style headers
    return text
      .replace(/\*\*/g, '')
      .replace(/\*/g, '')
      .replace(/^#+\s/gm, '');
  }

  async sendMessage(history: { role: 'user' | 'model'; parts: { text: string }[] }[], currentMessage: string) {
    const response = await this.ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [...history, { role: 'user', parts: [{ text: currentMessage }] }],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        tools: [{ googleSearch: {} }],
      },
    });

    let text = response.text || "I apologize, I'm having trouble processing that request.";
    
    // Cleanup any lingering markdown formatting
    text = this.cleanResponse(text);

    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    
    const groundingUrls = groundingChunks
      .filter(chunk => chunk.web)
      .map(chunk => ({
        title: chunk.web?.title || 'External Source',
        uri: chunk.web?.uri || '#'
      }));

    return { text, groundingUrls };
  }
}

export const geminiService = new GeminiService();
