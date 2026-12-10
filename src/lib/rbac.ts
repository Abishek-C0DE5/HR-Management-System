import type { PermissionCode, RoleSlug } from '@/types/hrms';

export const ROLE_LABELS: Record<RoleSlug, string> = {
  super_admin: 'Super Admin',
  hr_admin: 'HR Administrator',
  hr_manager: 'HR Manager',
  department_manager: 'Department Manager',
  employee: 'Employee',
  finance_manager: 'Finance Manager',
  recruitment_manager: 'Recruitment Manager',
};

export const ROLE_PERMISSIONS: Record<RoleSlug, PermissionCode[]> = {
  super_admin: [
    'dashboard.admin',
    'employees.view',
    'employees.create',
    'employees.edit',
    'employees.delete',
    'departments.manage',
    'attendance.view_all',
    'attendance.manage',
    'leave.request',
    'leave.approve_all',
    'leave.configure',
    'payroll.view_all',
    'payroll.manage',
    'payslips.view_own',
    'recruitment.manage',
    'performance.view_team',
    'performance.manage',
    'knowledge.chat',
    'knowledge.manage',
    'reports.view',
    'admin.users',
    'admin.settings',
    'admin.audit',
  ],
  hr_admin: [
    'dashboard.hr',
    'employees.view',
    'employees.create',
    'employees.edit',
    'employees.delete',
    'departments.manage',
    'attendance.view_all',
    'attendance.manage',
    'leave.request',
    'leave.approve_all',
    'leave.configure',
    'payslips.view_own',
    'recruitment.manage',
    'performance.manage',
    'knowledge.chat',
    'knowledge.manage',
    'reports.view',
  ],
  hr_manager: [
    'dashboard.hr',
    'employees.view',
    'employees.edit',
    'attendance.view_all',
    'attendance.manage',
    'leave.request',
    'leave.approve_all',
    'payslips.view_own',
    'performance.view_team',
    'knowledge.chat',
    'knowledge.manage',
    'reports.view',
  ],
  department_manager: [
    'dashboard.manager',
    'employees.view',
    'attendance.view_team',
    'leave.request',
    'leave.approve_team',
    'payslips.view_own',
    'performance.view_team',
    'knowledge.chat',
  ],
  employee: [
    'dashboard.employee',
    'leave.request',
    'payslips.view_own',
    'knowledge.chat',
  ],
  finance_manager: [
    'dashboard.employee',
    'employees.view',
    'leave.request',
    'payroll.view_all',
    'payroll.manage',
    'payslips.view_own',
    'reports.view',
    'knowledge.chat',
  ],
  recruitment_manager: [
    'dashboard.employee',
    'employees.view',
    'leave.request',
    'payslips.view_own',
    'recruitment.manage',
    'knowledge.chat',
  ],
};

export function hasPermission(
  permissions: PermissionCode[],
  required: PermissionCode
): boolean {
  return permissions.includes(required);
}

export function hasAnyPermission(
  permissions: PermissionCode[],
  required: PermissionCode[]
): boolean {
  return required.some((p) => permissions.includes(p));
}
