# Security Architecture

- **Server-Side RBAC**: Every API route and restricted page checks `getServerSession()` and `hasPermission()`.
- **Row-Level Security (RLS)**: Enabled on `profiles`, `employees`, `attendance`, `leave_requests`, `salary_structures`, `payroll_records`, `payslips`, `documents`, `document_chunks`, `chat_conversations`, `chat_messages`, and `notifications`.
- **Secret Isolation**: `GEMINI_API_KEY` and `SUPABASE_SERVICE_ROLE_KEY` are strictly server-side.
- **Payroll Isolation**: Salary records are never sent to the general RAG knowledge assistant.
