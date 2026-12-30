import Groq from 'groq-sdk';

const getGroqClient = (): Groq => {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    throw new Error('GROQ_API_KEY environment variable is required');
  }
  return new Groq({ apiKey });
};

// Valid roles for Groq API
type ValidRole = 'user' | 'system' | 'assistant' | 'tool' | 'function';

const isValidRole = (role: string): role is ValidRole => {
  return ['user', 'system', 'assistant', 'tool', 'function'].includes(role);
};

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { message, history } = req.body ?? {};

    if (typeof message !== 'string' || message.trim().length === 0) {
      return res.status(400).json({ error: "Missing or invalid 'message' in request body" });
    }

    const groqClient = getGroqClient();

    // Build messages array with proper type safety (exclude "tool" unless you provide tool_call_id)
    const messages: Array<
      | { role: 'system'; content: string }
      | { role: 'user' | 'assistant'; content: string }
      | { role: 'function'; name: string; content: string }
    > = [
      {
        role: 'system',
        content:
          'You are a helpful virtual property assistant for Rudra Developers. Use ONLY the project data provided—do not invent, generate, or imagine any information. If information is not in the provided data, respond with "I don\'t know" or "I don\'t have that information." Never make up projects, prices, locations, amenities, or any other details. Only answer questions using exact data provided to you.',
      },
    ];

    // Safely map history messages
    if (Array.isArray(history)) {
      for (const msg of history) {
        if (!msg || typeof msg !== 'object') continue;

        let role: ValidRole;

        // Handle role mapping
        if (msg.role === 'model') {
          role = 'assistant';
        } else if (isValidRole(msg.role)) {
          role = msg.role;
        } else {
          role = 'user'; // fallback
        }

        const content = typeof msg.text === 'string' ? msg.text : String(msg.text ?? '');

        if (role === 'function') {
          messages.push({
            role: 'function',
            name: typeof msg.name === 'string' && msg.name.trim() ? msg.name : 'function_call',
            content,
          });
        } else if (role === 'user' || role === 'assistant') {
          messages.push({ role, content });
        }
        // If role is "tool", skip unless you provide tool_call_id and other required fields
      }
    }

    // Add current user message
    messages.push({
      role: 'user',
      content: message,
    });

    const completion = await groqClient.chat.completions.create({
      messages,
      model: 'openai/gpt-oss-120b',
      max_completion_tokens: 4096, // Adjust based on your needs (max 65,536)
      temperature: 0.2, // Optional: add for more controlled responses
    });

    const responseText = completion.choices?.[0]?.message?.content;

    return res.json({
      text: responseText ?? "I'm sorry, I couldn't process that request.",
    });
  } catch (error: any) {
    console.error('Groq API Error:', error);

    // Better error categorization
    const statusCode =
      error?.status === 429 ? 429 : error?.status === 401 ? 401 : error?.status === 400 ? 400 : 500;

    return res.status(statusCode).json({
      error: error?.message ?? 'Internal Server Error',
      ...(process.env.NODE_ENV === 'development' && { stack: error?.stack }),
    });
  }
}
