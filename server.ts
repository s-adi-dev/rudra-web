import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import Groq from 'groq-sdk';
import dotenv from 'dotenv';

dotenv.config();

// Import project data for AI context
import { PROJECTS } from './constants.js';

type ChatHistoryItem = {
  role: 'user' | 'model' | 'assistant';
  text: string;
};

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Groq client lazily
  let groq: Groq | null = null;
  const getGroqClient = () => {
    if (!groq) {
      const apiKey = globalThis.process.env.GROQ_API_KEY;
      if (!apiKey) {
        throw new Error('GROQ_API_KEY environment variable is required');
      }
      groq = new Groq({ apiKey });
    }
    return groq;
  };

  // API routes
  app.get('/api/image-proxy', async (req, res) => {
    const id = typeof req.query.id === 'string' ? req.query.id.trim() : '';

    if (!id || !/^[a-zA-Z0-9_-]+$/.test(id)) {
      return res.status(400).json({ error: 'Missing or invalid image id' });
    }

    const upstreamUrls = [
      `https://lh3.googleusercontent.com/d/${id}=w2000`,
      `https://drive.usercontent.google.com/download?id=${id}&export=view`,
      `https://drive.google.com/uc?export=view&id=${id}`,
      `https://drive.google.com/thumbnail?id=${id}&sz=w2000`,
    ];

    for (const url of upstreamUrls) {
      try {
        const upstream = await globalThis.fetch(url, {
          redirect: 'follow',
          headers: {
            // Some Google endpoints are stricter without a browser-like UA.
            'user-agent': 'Mozilla/5.0 RudraDevelopersImageProxy/1.0',
          },
        });

        if (!upstream.ok) {
          continue;
        }

        const contentType = upstream.headers.get('content-type') || '';
        if (!contentType.startsWith('image/')) {
          continue;
        }

        const imageBuffer = globalThis.Buffer.from(await upstream.arrayBuffer());

        res.setHeader('Content-Type', contentType);
        res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=86400');
        return res.status(200).send(imageBuffer);
      } catch {
        // Try next candidate URL.
      }
    }

    return res.status(502).json({ error: 'Unable to fetch image from upstream source' });
  });

  app.post('/api/chat', async (req, res) => {
    try {
      const { message, history } = req.body as {
        message: string;
        history: ChatHistoryItem[];
      };
      const groqClient = getGroqClient();
      const historyMessages: Array<{ role: 'assistant' | 'user'; content: string }> = history.map(
        (msg) => ({
          role: msg.role === 'model' || msg.role === 'assistant' ? 'assistant' : 'user',
          content: msg.text,
        })
      );

      // Strict data-only system instruction
      const systemInstruction = `You are the Virtual Sales Concierge for Rudra Developers.
    Your tone should be professional, polite, luxurious, and helpful.

    CRITICAL RULES - FOLLOW STRICTLY:
    1. You MUST use ONLY the project data provided below as your single source of truth.
    2. You MUST NOT invent, generate, create, or imagine any information.
    3. You MUST NOT make up projects, locations, prices, amenities, RERA numbers, construction status, or any other details.
    4. If information is not explicitly listed in the project data below, you MUST say "I don't know" or "I don't have that information."
    5. Do not create lists of projects that do not exist in the data below.
    6. Do not describe features or amenities that are not listed in the data below.
    7. Do not assume every project is in one city—only mention locations as they appear in the data.

    PROJECT DATA (Your only source of truth):
    ${JSON.stringify(PROJECTS, null, 2)}

    YOUR ONLY ALLOWED ACTIONS:
    1. Answer questions about projects that are listed in the data above with their exact details.
    2. Recommend projects based on specific criteria mentioned in the data (BHK, location, price, status).
    3. Encourage users to contact the sales team or visit a site.
    4. If a user asks for information not in the data, say: "I don't have that information. Please contact our sales team."
    5. If asked a general question unrelated to Rudra Developers, politely redirect: "I'm here to help with Rudra Developers' projects. How can I assist you?"

    DO NOT:
    - Generate fictional projects or project names
    - Make up prices, amenities, or locations
    - Create descriptions beyond what's in the data
    - Provide general knowledge or entertainment
    - Answer questions outside Rudra Developers`;

      const completion = await groqClient.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: systemInstruction,
          },
          ...historyMessages,
          {
            role: 'user',
            content: message,
          },
        ],
        model: 'openai/gpt-oss-120b',
        temperature: 0.7,
        max_completion_tokens: 1024,
      });

      const responseText =
        completion.choices[0]?.message?.content || "I'm sorry, I couldn't process that request.";
      res.json({ text: responseText });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Internal Server Error';
      console.error('Groq API Error:', error);
      res.status(500).json({ error: message });
    }
  });

  // Vite middleware for development
  if (globalThis.process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(globalThis.process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
