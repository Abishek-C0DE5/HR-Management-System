# System Architecture

- **Presentation Layer**: Next.js App Router (`src/app/(app)/*`) with persistent collapsible `AppShell` sidebar filtered by `UserSession.permissions`.
- **API & Authorization Layer**: Next.js Route Handlers (`src/app/api/*`) validating inputs with Zod and enforcing RBAC permissions server-side via `getServerSession()` and `hasPermission()`.
- **Data Layer**: Supabase PostgreSQL with Row-Level Security (RLS) and `pgvector` for semantic search.
- **AI / RAG Layer**: `src/lib/ai/rag.ts` handles text chunking, Gemini embeddings, permission-filtered retrieval, and grounded generation.
