-- Cubix Tech Nepal — Development Seed Data

-- 1. Roles
INSERT INTO roles (name, slug, description, is_system) VALUES
  ('Super Admin', 'super_admin', 'Full system administration and configuration', true),
  ('HR Administrator', 'hr_admin', 'Manage employee records, attendance, leave, recruitment, and policies', true),
  ('HR Manager', 'hr_manager', 'Manage HR workflows and review leave requests', true),
  ('Department Manager', 'department_manager', 'Manage department team, attendance, leave approvals, and performance', true),
  ('Employee', 'employee', 'Standard employee self-service access', true),
  ('Finance Manager', 'finance_manager', 'Manage payroll, salary structures, and payslips', true),
  ('Recruitment Manager', 'recruitment_manager', 'Manage job openings, applicants, and interviews', true)
ON CONFLICT (slug) DO NOTHING;

-- 2. Permissions
INSERT INTO permissions (code, module, description) VALUES
  ('dashboard.admin', 'dashboard', 'View admin overview dashboard'),
  ('dashboard.hr', 'dashboard', 'View HR overview dashboard'),
  ('dashboard.manager', 'dashboard', 'View manager overview dashboard'),
  ('dashboard.employee', 'dashboard', 'View employee overview dashboard'),
  ('employees.view', 'employees', 'View employee directory and profiles'),
  ('employees.create', 'employees', 'Create new employee records'),
  ('employees.edit', 'employees', 'Edit employee records'),
  ('employees.delete', 'employees', 'Deactivate/delete employee records'),
  ('departments.manage', 'departments', 'Create and edit departments'),
  ('attendance.view_all', 'attendance', 'View all employee attendance'),
  ('attendance.view_team', 'attendance', 'View team attendance'),
  ('attendance.manage', 'attendance', 'Approve attendance corrections'),
  ('leave.request', 'leave', 'Submit leave requests'),
  ('leave.approve_team', 'leave', 'Approve or reject team leave requests'),
  ('leave.approve_all', 'leave', 'Approve or reject any leave request'),
  ('leave.configure', 'leave', 'Configure leave types and policies'),
  ('payroll.view_all', 'payroll', 'View all payroll records and salary structures'),
  ('payroll.manage', 'payroll', 'Process payroll and manage salary structures'),
  ('payslips.view_own', 'payroll', 'View own payslips'),
  ('recruitment.manage', 'recruitment', 'Manage job openings, candidates, and interviews'),
  ('performance.view_team', 'performance', 'View and submit team performance reviews'),
  ('performance.manage', 'performance', 'Manage performance cycles'),
  ('knowledge.chat', 'knowledge', 'Use AI Company Assistant'),
  ('knowledge.manage', 'knowledge', 'Upload, edit, and manage Knowledge Base documents'),
  ('reports.view', 'reports', 'View reports and analytics'),
  ('admin.users', 'admin', 'Manage users and role assignments'),
  ('admin.settings', 'admin', 'Configure system and company settings'),
  ('admin.audit', 'admin', 'View system audit logs')
ON CONFLICT (code) DO NOTHING;

-- 3. Default Work Schedule (Nepal Standard Time)
INSERT INTO work_schedules (name, timezone, start_time, end_time, grace_period_minutes, working_days, is_default)
VALUES ('Kathmandu Standard (Sun-Fri / Mon-Fri)', 'Asia/Kathmandu', '09:30:00', '18:00:00', 15, '{1,2,3,4,5}', true);

-- 4. Departments
INSERT INTO departments (name, code, description) VALUES
  ('Engineering', 'ENG', 'Software Engineering, QA, and DevOps'),
  ('Product & Design', 'PRD', 'Product Management and UI/UX Design'),
  ('Human Resources', 'HR', 'People Operations, Talent Acquisition, and Culture'),
  ('Finance & Accounts', 'FIN', 'Payroll, Accounting, and Compliance'),
  ('Sales & Marketing', 'MKT', 'Business Development and Digital Marketing'),
  ('IT & Security', 'IT', 'Internal IT Infrastructure and Cybersecurity')
ON CONFLICT (code) DO NOTHING;

-- 5. Leave Types
INSERT INTO leave_types (name, code, description, default_days_per_year, is_paid, requires_approval) VALUES
  ('Annual Leave', 'ANNUAL', 'Paid annual vacation leave', 18, true, true),
  ('Sick Leave', 'SICK', 'Paid medical and sick leave', 12, true, true),
  ('Casual Leave', 'CASUAL', 'Short-notice personal or casual leave', 6, true, true),
  ('Unpaid Leave', 'UNPAID', 'Leave without pay', 30, false, true)
ON CONFLICT (code) DO NOTHING;

-- 6. Company Settings
INSERT INTO company_settings (company_name, address, contact_email, contact_phone, timezone, ai_similarity_threshold, ai_top_k)
VALUES ('Cubix Tech Nepal', 'Jhamsikhel, Lalitpur, Kathmandu Valley, Nepal', 'hr@cubixtechnepal.com', '+977-1-5550199', 'Asia/Kathmandu', 0.65, 5);
