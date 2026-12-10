import { NextResponse } from 'next/server';
import { getServerSession } from '@/lib/auth/session';
import { DEMO_ATTENDANCE } from '@/lib/demo-store';
import type { AttendanceRecord } from '@/types/hrms';

const devAttendance: AttendanceRecord[] = [...DEMO_ATTENDANCE];

export async function GET() {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  return NextResponse.json({ records: devAttendance });
}

export async function POST(request: Request) {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { action } = (await request.json()) as { action: 'check_in' | 'check_out' };
    const today = new Date().toISOString().split('T')[0];
    const nowIso = new Date().toISOString();
    const empId = session.employeeId ?? 'emp-007';

    const existing = devAttendance.find(
      (a) => a.employee_id === empId && a.attendance_date === today
    );

    if (action === 'check_in') {
      if (existing?.check_in_at) {
        return NextResponse.json(
          { error: 'Duplicate check-in prevented: already checked in today.' },
          { status: 409 }
        );
      }

      const record: AttendanceRecord = {
        id: `att-${Date.now()}`,
        employee_id: empId,
        employee_name: session.fullName,
        attendance_date: today,
        check_in_at: nowIso,
        check_out_at: null,
        status: 'present',
        working_minutes: 0,
        is_late: false,
        is_early_departure: false,
        correction_requested: false,
      };
      devAttendance.unshift(record);
      return NextResponse.json({ record }, { status: 201 });
    }

    if (action === 'check_out') {
      if (!existing || !existing.check_in_at) {
        return NextResponse.json(
          { error: 'Cannot check out before checking in.' },
          { status: 400 }
        );
      }
      if (existing.check_out_at) {
        return NextResponse.json(
          { error: 'Already checked out for today.' },
          { status: 409 }
        );
      }

      existing.check_out_at = nowIso;
      const diffMs = new Date(nowIso).getTime() - new Date(existing.check_in_at).getTime();
      existing.working_minutes = Math.max(1, Math.round(diffMs / 60000));
      return NextResponse.json({ record: existing });
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
