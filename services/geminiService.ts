import { GoogleGenAI, GenerateContentResponse } from '@google/genai';
import { AI_SYSTEM_INSTRUCTION } from '../constants';

// Vite only exposes env vars that are prefixed with VITE_.
// Set VITE_GEMINI_API_KEY or VITE_GROQ_API_KEY in Vercel (and redeploy) for production.
const apiKey = import.meta.env.VITE_GEMINI_API_KEY || import.meta.env.VITE_GROQ_API_KEY || '';
// Note: In a real production app, ensure API key is present.
// For this demo, the component handles the missing key UI.

const ai = new GoogleGenAI({ apiKey });

export const generateResponse = async (
  userMessage: string,
  history: { role: 'user' | 'model'; text: string }[]
): Promise<string> => {
  if (!apiKey) {
    return 'I am currently offline (API Key missing). Please contact our sales team directly at +91 22 1234 5678.';
  }

  try {
    // Construct the prompt with history context
    // In a full implementation, we would use the ChatSession API,
    // but for a simple stateless-like request wrapper or single turn with history context injection:

    let promptContext = '';
    history.forEach((msg) => {
      promptContext += `${msg.role === 'user' ? 'User' : 'Agent'}: ${msg.text}\n`;
    });
    promptContext += `User: ${userMessage}\nAgent:`;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: promptContext,
      config: {
        systemInstruction: AI_SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    return response.text || "I apologize, I couldn't process that request. Please try again.";
  } catch (error) {
    console.error('Gemini API Error:', error);
    return 'I am currently experiencing high traffic. Please try again later or contact our sales office.';
  }
};
