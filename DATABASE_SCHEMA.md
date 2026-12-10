# Database Schema

Defined in `supabase/migrations/001_initial_schema.sql`:
- **Auth & RBAC**: `profiles`, `roles`, `permissions`, `role_permissions`, `employee_roles`
- **Organization**: `departments`, `positions`, `employees`, `reporting_relationships`, `work_schedules`
- **Time & Leave**: `attendance`, `holidays`, `leave_types`, `leave_balances`, `leave_requests`, `leave_approvals`
- **Payroll (Restricted)**: `salary_structures`, `payroll_runs`, `payroll_records`, `payslips`
- **Recruitment & Performance**: `job_openings`, `candidates`, `applications`, `interviews`, `performance_cycles`, `performance_reviews`, `employee_goals`
- **Knowledge & AI**: `documents`, `document_permissions`, `document_chunks` (`vector(768)`), `chat_conversations`, `chat_messages`
- **Governance**: `notifications`, `announcements`, `audit_logs`, `company_settings`
