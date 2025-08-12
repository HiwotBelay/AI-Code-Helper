# AI Code Helper

A Next.js app where authenticated users can ask coding questions to an AI model and view their query history. Includes rate limiting and MongoDB persistence.

## Setup

1. Copy `.env.example` to `.env.local` and fill values.
2. Install dependencies:

```bash
npm install
```

3. Run the dev server:

```bash
npm run dev
```

## Tech
- Next.js (App Router, TypeScript)
- NextAuth (Credentials)
- MongoDB (Mongoose)
- OpenAI Node SDK
- Tailwind CSS

## Rate Limiting
- 5 requests per user per minute enforced on the `/api/ask` route.
