# 🚀 Quick Start - AI Concierge Local Setup

## 3 Simple Steps to Get AI Working Locally:

### Step 1: Get Your Groq API Key

1. Go to https://console.groq.com/
2. Sign up or log in
3. Navigate to API Keys section
4. Copy your API key

### Step 2: Add Key to `.env.local`

Open `.env.local` in the project root and replace:

```
GROQ_API_KEY=your_groq_api_key_here
```

With your actual key from Step 1.

### Step 3: Restart Dev Server

```bash
npm run dev
```

## ✅ What's Fixed

| Issue                                   | Status   | Solution                                                       |
| --------------------------------------- | -------- | -------------------------------------------------------------- |
| AI not working locally                  | ✅ FIXED | Added GROQ_API_KEY setup + env handling                        |
| Responses not updated with project info | ✅ FIXED | Server now imports PROJECTS and includes in system instruction |
| AI answers non-Rudra questions          | ✅ FIXED | Added strict guardrails in system prompt                       |

## 🛡️ Guardrails Examples

**AI Will NOT Answer:**

- "What is Python used for?" ❌
- "Tell me a joke" ❌
- "What's the weather today?" ❌

**AI WILL Answer:**

- "Tell me about Rudra Kristina-I" ✅
- "What's the lowest price in Kharghar?" ✅
- "Schedule a site visit" ✅

## 📍 Where Things Are

- **API Handler**: [server.ts](server.ts) (local) & [api/chat.ts](api/chat.ts) (production)
- **AI System Prompt**: [constants.ts](constants.ts#L163)
- **Chat Component**: [components/AIConcierge.tsx](components/AIConcierge.tsx)
- **Projects Data**: [constants.ts](constants.ts#L38)

## 🔧 Environment Variables

**Local Development** (.env.local):

```
GROQ_API_KEY=your_key_here
```

**Production** (Vercel/Netlify Dashboard):

```
GROQ_API_KEY=your_production_key
```

## 📞 Production Will Work Because:

- Production uses `api/chat.ts` (backend handler)
- Backend has `GROQ_API_KEY` in environment variables
- No frontend API key exposure (secure!)
- Same guardrails and project context applied

---

**Need Help?** Check [AI_SETUP_GUIDE.md](AI_SETUP_GUIDE.md) for detailed troubleshooting.
