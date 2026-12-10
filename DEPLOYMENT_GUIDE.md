# Deployment Guide

1. Provision a Supabase project and run `supabase/migrations/001_initial_schema.sql` + `supabase/seed.sql`.
2. Deploy to Vercel or any Node.js host.
3. Set all environment variables from `.env.example` in your hosting provider's dashboard.
4. Run `npm run build` and `npm start`.
