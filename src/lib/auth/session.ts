import { cookies } from 'next/headers';
import { createSupabaseServerClient, isSupabaseConfigured } from '@/lib/supabase/server';
import { ROLE_LABELS, ROLE_PERMISSIONS } from '@/lib/rbac';
import type { RoleSlug, UserSession } from '@/types/hrms';

const DEMO_ROLE_COOKIE = 'cubix_demo_role';

export const DEMO_USERS: Record<RoleSlug, Omit<UserSession, 'permissions' | 'isDemoMode'>> = {
  super_admin: {
    id: 'demo-super-admin',
    email: 'bikash.maharjan@cubixtechnepal.com',
    fullName: 'Bikash Maharjan',
    employeeId: 'emp-001',
    departmentId: 'dept-it',
    departmentName: 'IT & Security',
    jobTitle: 'Chief Technology Officer',
    role: 'super_admin',
    roleName: ROLE_LABELS.super_admin,
  },
  hr_admin: {
    id: 'demo-hr-admin',
    email: 'priya.adhikari@cubixtechnepal.com',
    fullName: 'Priya Adhikari',
    employeeId: 'emp-003',
    departmentId: 'dept-hr',
    departmentName: 'Human Resources',
    jobTitle: 'Head of People & HR',
    role: 'hr_admin',
    roleName: ROLE_LABELS.hr_admin,
  },
  hr_manager: {
    id: 'demo-hr-manager',
    email: 'hr.manager@cubixtechnepal.com',
    fullName: 'Kabita Rai',
    employeeId: 'emp-003',
    departmentId: 'dept-hr',
    departmentName: 'Human Resources',
    jobTitle: 'HR Manager',
    role: 'hr_manager',
    roleName: ROLE_LABELS.hr_manager,
  },
  department_manager: {
    id: 'demo-dept-manager',
    email: 'aarav.shrestha@cubixtechnepal.com',
    fullName: 'Aarav Shrestha',
    employeeId: 'emp-002',
    departmentId: 'dept-eng',
    departmentName: 'Engineering',
    jobTitle: 'VP of Engineering',
    role: 'department_manager',
    roleName: ROLE_LABELS.department_manager,
  },
  employee: {
    id: 'demo-employee',
    email: 'suman.tamang@cubixtechnepal.com',
    fullName: 'Suman Tamang',
    employeeId: 'emp-007',
    departmentId: 'dept-eng',
    departmentName: 'Engineering',
    jobTitle: 'Senior Full-Stack Engineer',
    role: 'employee',
    roleName: ROLE_LABELS.employee,
  },
  finance_manager: {
    id: 'demo-finance-manager',
    email: 'ramesh.thapa@cubixtechnepal.com',
    fullName: 'Ramesh Thapa',
    employeeId: 'emp-005',
    departmentId: 'dept-fin',
    departmentName: 'Finance & Accounts',
    jobTitle: 'Finance Manager',
    role: 'finance_manager',
    roleName: ROLE_LABELS.finance_manager,
  },
  recruitment_manager: {
    id: 'demo-recruitment-manager',
    email: 'nisha.karki@cubixtechnepal.com',
    fullName: 'Nisha Karki',
    employeeId: 'emp-006',
    departmentId: 'dept-mkt',
    departmentName: 'Sales & Marketing',
    jobTitle: 'Recruitment Manager',
    role: 'recruitment_manager',
    roleName: ROLE_LABELS.recruitment_manager,
  },
};

export async function getServerSession(): Promise<UserSession | null> {
  if (!isSupabaseConfigured()) {
    const cookieStore = await cookies();
    const roleCookie = cookieStore.get(DEMO_ROLE_COOKIE)?.value as RoleSlug | undefined;
    if (!roleCookie || !DEMO_USERS[roleCookie]) {
      return null;
    }
    const base = DEMO_USERS[roleCookie];
    return {
      ...base,
      permissions: ROLE_PERMISSIONS[roleCookie],
      isDemoMode: true,
    };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) return null;

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  // Fetch employee & role from database
  const { data: employee } = await supabase
    .from('employees')
    .select(
      `
      id,
      first_name,
      last_name,
      job_title,
      department_id,
      departments(name),
      employee_roles(roles(slug, name))
    `
    )
    .eq('profile_id', user.id)
    .single();

  const roleSlug: RoleSlug =
    (employee?.employee_roles?.[0]?.roles as unknown as { slug: RoleSlug } | undefined)?.slug ??
    'employee';

  return {
    id: user.id,
    email: user.email ?? '',
    fullName: employee
      ? `${employee.first_name} ${employee.last_name}`
      : user.user_metadata?.full_name ?? user.email ?? 'User',
    employeeId: employee?.id ?? null,
    departmentId: employee?.department_id ?? null,
    departmentName:
      (employee?.departments as unknown as { name: string } | undefined)?.name ?? null,
    jobTitle: employee?.job_title ?? 'Employee',
    role: roleSlug,
    roleName: ROLE_LABELS[roleSlug] ?? 'Employee',
    permissions: ROLE_PERMISSIONS[roleSlug] ?? ROLE_PERMISSIONS.employee,
    isDemoMode: false,
  };
}
