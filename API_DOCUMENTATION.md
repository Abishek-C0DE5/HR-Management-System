# API Documentation

- `POST /api/auth/login` — Authenticate via Supabase Auth or Development Mode role.
- `POST /api/auth/logout` — Clear session.
- `GET /api/employees` — List/filter employees (`employees.view`).
- `POST /api/employees` — Create employee (`employees.create`).
- `GET /api/attendance` — List attendance records.
- `POST /api/attendance` — Server-timestamped `check_in` / `check_out`.
- `GET /api/leave` — List leave requests.
- `POST /api/leave` — Submit leave request.
- `PATCH /api/leave` — Approve/reject leave (`leave.approve_team` / `leave.approve_all`).
- `POST /api/ai/chat` — Grounded RAG Q&A (`knowledge.chat`).
- `GET / POST / DELETE /api/knowledge-base` — Manage KB documents (`knowledge.manage`).
