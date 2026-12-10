# Cubix Tech Nepal — Enterprise HRMS + AI Company Assistant

A production-oriented Enterprise Human Resource Management System (HRMS) and RAG-powered AI Company Assistant built for **Cubix Tech Nepal**.

## Technology Stack
- **Frontend**: Next.js (App Router), TypeScript, Tailwind CSS, Lucide Icons, Recharts, Sonner
- **Backend**: Next.js Route Handlers, Supabase (PostgreSQL, Auth, Storage, Realtime, pgvector)
- **AI / RAG**: Google Gemini API (`@google/genai`), Gemini Embeddings, pgvector similarity search
- **Validation**: Zod

## Core Modules
- **Role-Based Access Control (RBAC)**: 7 roles (`super_admin`, `hr_admin`, `hr_manager`, `department_manager`, `employee`, `finance_manager`, `recruitment_manager`)
- **Employee & Department Management**: Directory, search/filters, profiles, organization chart
- **Attendance & Leave**: Server-timestamped check-in/out (`Asia/Kathmandu`), leave requests & approvals
- **Payroll & Payslips**: Restricted NPR salary structures and personal payslips
- **Recruitment & Performance**: Job openings, pipeline stages, review cycles
- **AI Company Assistant**: Grounded RAG Q&A with document citations and permission filtering
- **Knowledge Base**: Upload PDF/DOCX/TXT documents with access classification

## Quick Start
1. Copy `.env.example` to `.env.local` and configure Supabase + Gemini keys (or run in Development Mode without keys).
2. Install dependencies: `npm install`
3. Start development server: `npm run dev`
4. Open `http://localhost:3000`

See [SETUP_GUIDE.md](./SETUP_GUIDE.md) and [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for full details.
