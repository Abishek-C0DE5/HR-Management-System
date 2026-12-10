# Setup Guide — Cubix Tech Nepal HRMS

## Prerequisites
- Node.js 20+
- npm 10+
- Supabase project (with `pgvector` enabled)
- Google Gemini API key

## Environment Variables
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

Configure:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `GEMINI_API_KEY`
- `GEMINI_MODEL` (e.g. `gemini-2.5-flash`)
- `GEMINI_EMBEDDING_MODEL` (e.g. `text-embedding-004`)

## Database Setup
1. Run `supabase/migrations/001_initial_schema.sql` in the Supabase SQL Editor.
2. Run `supabase/seed.sql` to populate roles, permissions, departments, leave types, and company settings.

## Development Mode
If Supabase or Gemini credentials are not yet configured, the application runs in **Development Mode** with a role-switcher on `/login` so you can test all 7 RBAC roles, workflows, and the AI Assistant.
