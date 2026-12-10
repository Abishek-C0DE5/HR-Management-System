import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getServerSession } from '@/lib/auth/session';
import { hasPermission } from '@/lib/rbac';
import { createSupabaseServerClient, isSupabaseConfigured } from '@/lib/supabase/server';
import { DEMO_EMPLOYEES } from '@/lib/demo-store';

const createEmployeeSchema = z.object({
  employee_code: z.string().min(2),
  first_name: z.string().min(1),
  last_name: z.string().min(1),
  email: z.string().email(),
  phone: z.string().optional(),
  department_id: z.string().min(1),
  job_title: z.string().min(2),
  joining_date: z.string().min(4),
  employment_type: z.enum(['full_time', 'part_time', 'contract', 'intern']).default('full_time'),
  employment_status: z
    .enum(['active', 'probation', 'on_leave', 'terminated', 'resigned'])
    .default('active'),
});

// In-memory store for dev mode mutations
const devEmployees = [...DEMO_EMPLOYEES];

export async function GET(request: Request) {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  if (!hasPermission(session.permissions, 'employees.view')) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const { searchParams } = new URL(request.url);
  const search = searchParams.get('search')?.toLowerCase() ?? '';
  const departmentId = searchParams.get('department_id') ?? '';
  const status = searchParams.get('status') ?? '';

  if (!isSupabaseConfigured()) {
    const filtered = devEmployees.filter((emp) => {
      const matchesSearch =
        !search ||
        `${emp.first_name} ${emp.last_name}`.toLowerCase().includes(search) ||
        emp.email.toLowerCase().includes(search) ||
        emp.employee_code.toLowerCase().includes(search) ||
        emp.job_title.toLowerCase().includes(search);
      const matchesDept = !departmentId || emp.department_id === departmentId;
      const matchesStatus = !status || emp.employment_status === status;
      return matchesSearch && matchesDept && matchesStatus;
    });
    return NextResponse.json({ employees: filtered });
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json({ error: 'Database unavailable' }, { status: 500 });
  }

  let query = supabase
    .from('employees')
    .select('*, departments(name)')
    .is('deleted_at', null)
    .order('created_at', { ascending: false });

  if (departmentId) query = query.eq('department_id', departmentId);
  if (status) query = query.eq('employment_status', status);

  const { data, error } = await query;
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ employees: data ?? [] });
}

export async function POST(request: Request) {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  if (!hasPermission(session.permissions, 'employees.create')) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  try {
    const body = await request.json();
    const parsed = createEmployeeSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    if (!isSupabaseConfigured()) {
      const newEmp = {
        id: `emp-${Date.now()}`,
        ...parsed.data,
        department_name: 'Engineering',
      };
      devEmployees.unshift(newEmp);
      return NextResponse.json({ employee: newEmp }, { status: 201 });
    }

    const supabase = await createSupabaseServerClient();
    if (!supabase) {
      return NextResponse.json({ error: 'Database unavailable' }, { status: 500 });
    }

    const { data, error } = await supabase
      .from('employees')
      .insert(parsed.data)
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ employee: data }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
