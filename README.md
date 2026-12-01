# ISI TEGUH AI-BOS Prototype v0.1

A local prototype dashboard built with Next.js, TypeScript and Tailwind CSS v4. Uses demo data and in-memory state only; no backend, API, AI or payment integration.

## Requirements
- Node.js 20.9+ (recommended current LTS)
- npm

## Run locally
1. Extract this folder.
2. Open terminal in the project folder.
3. Run `npm install`
4. Run `npm run dev`
5. Visit http://localhost:3000

## Prototype features
- Overview dashboard
- Customer leads table and add-lead modal
- Lead search
- Simulated GARVIS sales chat
- Quotation list and simulated owner approval
- Jobs and operations list
- Payment status demo
- Business settings

## Limitations
Demo seed records are not actual business records. State is held in memory and resets on reload. AI chat is scripted. No authentication, backend, database, social integrations, WhatsApp, FPX, or bank settlement is connected. Do not enter sensitive real customer data.

## Next milestone
Add persistence (SQLite + Prisma), then authenticated API routes, followed by OpenAI integration and n8n workflows.
