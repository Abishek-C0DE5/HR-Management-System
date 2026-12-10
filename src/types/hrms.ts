export type RoleSlug =
  | 'super_admin'
  | 'hr_admin'
  | 'hr_manager'
  | 'department_manager'
  | 'employee'
  | 'finance_manager'
  | 'recruitment_manager';

export type PermissionCode =
  | 'dashboard.admin'
  | 'dashboard.hr'
  | 'dashboard.manager'
  | 'dashboard.employee'
  | 'employees.view'
  | 'employees.create'
  | 'employees.edit'
  | 'employees.delete'
  | 'departments.manage'
  | 'attendance.view_all'
  | 'attendance.view_team'
  | 'attendance.manage'
  | 'leave.request'
  | 'leave.approve_team'
  | 'leave.approve_all'
  | 'leave.configure'
  | 'payroll.view_all'
  | 'payroll.manage'
  | 'payslips.view_own'
  | 'recruitment.manage'
  | 'performance.view_team'
  | 'performance.manage'
  | 'knowledge.chat'
  | 'knowledge.manage'
  | 'reports.view'
  | 'admin.users'
  | 'admin.settings'
  | 'admin.audit';

export interface UserSession {
  id: string;
  email: string;
  fullName: string;
  employeeId: string | null;
  departmentId: string | null;
  departmentName: string | null;
  jobTitle: string;
  role: RoleSlug;
  roleName: string;
  permissions: PermissionCode[];
  isDemoMode: boolean;
}

export interface Employee {
  id: string;
  employee_code: string;
  first_name: string;
  last_name: string;
  email: string;
  phone?: string;
  address?: string;
  department_id?: string;
  department_name?: string;
  job_title: string;
  manager_id?: string;
  manager_name?: string;
  joining_date: string;
  employment_type: 'full_time' | 'part_time' | 'contract' | 'intern';
  employment_status: 'active' | 'probation' | 'on_leave' | 'terminated' | 'resigned';
  avatar_url?: string;
  skills?: string[];
  emergency_contact_name?: string;
  emergency_contact_phone?: string;
  emergency_contact_relation?: string;
}

export interface Department {
  id: string;
  name: string;
  code: string;
  description?: string;
  head_employee_id?: string;
  head_name?: string;
  parent_department_id?: string | null;
  employee_count: number;
  is_active: boolean;
}

export interface AttendanceRecord {
  id: string;
  employee_id: string;
  employee_name?: string;
  attendance_date: string;
  check_in_at?: string | null;
  check_out_at?: string | null;
  status: 'present' | 'late' | 'half_day' | 'absent' | 'on_leave' | 'holiday' | 'weekend';
  working_minutes: number;
  is_late: boolean;
  is_early_departure: boolean;
  correction_requested: boolean;
  correction_reason?: string;
  correction_status?: 'pending' | 'approved' | 'rejected' | null;
}

export interface LeaveRequest {
  id: string;
  employee_id: string;
  employee_name?: string;
  department_name?: string;
  leave_type_id: string;
  leave_type_name?: string;
  start_date: string;
  end_date: string;
  total_days: number;
  reason: string;
  status: 'pending' | 'manager_approved' | 'approved' | 'rejected' | 'cancelled';
  created_at: string;
}

export interface KnowledgeDocument {
  id: string;
  title: string;
  file_name: string;
  file_type: 'pdf' | 'docx' | 'txt';
  file_size: number;
  category: string;
  department_id?: string | null;
  access_classification: 'public' | 'internal' | 'restricted' | 'confidential';
  version: number;
  ingestion_status: 'pending' | 'processing' | 'completed' | 'failed';
  processing_error?: string | null;
  chunk_count: number;
  created_at: string;
}

export interface ChatSource {
  document_id: string;
  document_title: string;
  category: string;
  page_number?: number | null;
  similarity: number;
  snippet: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  sources?: ChatSource[];
  created_at: string;
}
