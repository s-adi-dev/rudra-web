# AI Concierge Setup & Troubleshooting Guide

## Issues Fixed

### 1. **AI Not Working Locally (Now Fixed)** ✅

**Problem**: Missing `GROQ_API_KEY` environment variable  
**Solution**:

- Created `.env.local` file with template for `GROQ_API_KEY`
- Updated `server.ts` to properly load environment variables via `dotenv.config()`

**Action Required**:

1. Get your Groq API key from: https://console.groq.com/
2. Open `.env.local` and replace `your_groq_api_key_here` with your actual key
3. Restart the development server (`npm run dev`)

### 2. **Updated Response Content (Now Fixed)** ✅

**Problem**: System instruction lacked current project details, responses were generic  
**Solution**:

- Updated `server.ts` to import `PROJECTS` from `constants.ts`
- Enhanced system instruction with complete project information
- Added `temperature: 0.7` and `max_completion_tokens: 1024` for better responses
- AI now has access to all current pricing, RERA details, and project specifics

### 3. **AI Guardrails Added (Now Fixed)** ✅

**Problem**: AI could answer any general knowledge question unrelated to Rudra Developers  
**Solution**: Added strict guardrails in both `server.ts` and `constants.ts`:

**Guardrails implemented**:

- AI only answers questions about Rudra Developers, projects, and real estate
- Non-related queries are politely declined with redirection
- Examples of blocked questions:
  - ❌ "What is the capital of France?"
  - ❌ "Tell me a joke"
  - ❌ "How to cook pasta?"
- Examples of allowed questions:
  - ✅ "What projects does Rudra Developers have?"
  - ✅ "Tell me about Rudra Kristina-I"
  - ✅ "What's the price for a 2BHK in Kharghar?"

## Files Modified

1. **`server.ts`** - Enhanced API endpoint with:
   - Project data import
   - Comprehensive system instruction with guardrails
   - Better error handling

2. **`constants.ts`** - Updated AI system instruction with:
   - Clear guardrails for scope
   - Full project context
   - Examples of handling non-related queries

3. **`.env.local`** (New) - Local environment setup with:
   - GROQ_API_KEY placeholder
   - Instructions for obtaining key

## Production Deployment

**Important**: On production (Vercel/Netlify):

- Use `api/chat.ts` which already has enhanced guardrails
- Set `GROQ_API_KEY` environment variable in your deployment platform
- No local `.env.local` needed in production

## Testing Locally

1. **Ensure server is running**: `npm run dev`
2. **Chat with AI**:
   - Ask: "What projects do you have in Kharghar?"
   - Ask: "Tell me a joke" → Should be redirected
   - Ask: "What's the price for Rudra Kristina-I?" → Should get current pricing

## API Behavior

**Request Flow**:

```
User Message
  ↓
Frontend (AIConcierge.tsx)
  ↓
POST /api/chat
  ↓
server.ts handler (with guardrails + project context)
  ↓
Groq API (openai/gpt-oss-120b model)
  ↓
Enhanced Response with project details
```

## Troubleshooting

### Error: "GROQ_API_KEY environment variable is required"

- Check `.env.local` exists in root directory
- Verify key is not empty
- Restart dev server after adding key

### AI still responds to general questions

- Ensure `server.ts` changes are saved
- Restart development server
- Clear browser cache

### Production AI still not working

- Verify `GROQ_API_KEY` is set in deployment platform's environment variables
- Check Groq API status: https://status.groq.com
- Review server logs for errors
