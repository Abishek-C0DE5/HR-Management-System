import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getServerSession } from '@/lib/auth/session';
import { hasAnyPermission } from '@/lib/rbac';
import { DEMO_LEAVE_REQUESTS } from '@/lib/demo-store';
import type { LeaveRequest } from '@/types/hrms';

const createLeaveSchema = z.object({
  leave_type_id: z.string().min(1),
  leave_type_name: z.string().min(1),
  start_date: z.string().min(4),
  end_date: z.string().min(4),
  reason: z.string().min(3),
});

const devLeaves: LeaveRequest[] = [...DEMO_LEAVE_REQUESTS];

export async function GET() {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  return NextResponse.json({ requests: devLeaves });
}

export async function POST(request: Request) {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = createLeaveSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid leave request' }, { status: 400 });
    }

    const start = new Date(parsed.data.start_date);
    const end = new Date(parsed.data.end_date);
    if (end < start) {
      return NextResponse.json(
        { error: 'End date cannot be earlier than start date' },
        { status: 400 }
      );
    }

    const totalDays =
      Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;

    const newReq: LeaveRequest = {
      id: `lr-${Date.now()}`,
      employee_id: session.employeeId ?? 'emp-007',
      employee_name: session.fullName,
      department_name: session.departmentName ?? 'Engineering',
      leave_type_id: parsed.data.leave_type_id,
      leave_type_name: parsed.data.leave_type_name,
      start_date: parsed.data.start_date,
      end_date: parsed.data.end_date,
      total_days: totalDays,
      reason: parsed.data.reason,
      status: 'pending',
      created_at: new Date().toISOString(),
    };

    devLeaves.unshift(newReq);
    return NextResponse.json({ request: newReq }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  if (!hasAnyPermission(session.permissions, ['leave.approve_team', 'leave.approve_all'])) {
    return NextResponse.json({ error: 'Forbidden: approval permission required' }, { status: 403 });
  }

  try {
    const { id, action } = (await request.json()) as {
      id: string;
      action: 'approved' | 'rejected';
    };
    const target = devLeaves.find((l) => l.id === id);
    if (!target) {
      return NextResponse.json({ error: 'Leave request not found' }, { status: 404 });
    }
    target.status = action;
    return NextResponse.json({ request: target });
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
