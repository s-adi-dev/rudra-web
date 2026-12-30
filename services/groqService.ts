import { ChatMessage } from '../types';

export const generateGroqResponse = async (
  message: string,
  history: ChatMessage[]
): Promise<string> => {
  try {
    const response = await globalThis.fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ message, history }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Failed to fetch response from server');
    }

    const data = await response.json();
    return data.text;
  } catch (error) {
    console.error('Error generating Groq response:', error);
    return "I'm sorry, I'm having trouble connecting to my brain right now. Please try again later.";
  }
};
