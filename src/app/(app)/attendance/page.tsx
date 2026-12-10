'use client';

import { useEffect, useState } from 'react';
import { Clock, LogIn, LogOut } from 'lucide-react';
import { toast } from 'sonner';
import type { AttendanceRecord } from '@/types/hrms';
import { formatTimeNepal } from '@/lib/utils';

export default function AttendancePage() {
  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  async function fetchAttendance() {
    setLoading(true);
    try {
      const res = await fetch('/api/attendance');
      const data = await res.json();
      if (res.ok) setRecords(data.records ?? []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchAttendance();
  }, []);

  async function handleAction(action: 'check_in' | 'check_out') {
    setSubmitting(true);
    try {
      const res = await fetch('/api/attendance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'Action failed');
        return;
      }
      toast.success(action === 'check_in' ? 'Checked in (Nepal Time)' : 'Checked out');
      fetchAttendance();
    } catch {
      toast.error('Network error');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-[#111827] dark:text-white">Attendance</h1>
          <p className="text-sm text-[#64748B]">
            Server-timestamped check-in/out in Nepal Standard Time (Asia/Kathmandu).
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            disabled={submitting}
            onClick={() => handleAction('check_in')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium bg-[#2563EB] text-white hover:bg-[#1D4ED8] disabled:opacity-50"
          >
            <LogIn className="h-4 w-4" />
            Check In
          </button>
          <button
            disabled={submitting}
            onClick={() => handleAction('check_out')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium bg-white dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 text-[#111827] dark:text-white hover:bg-[#F8FAFC] disabled:opacity-50"
          >
            <LogOut className="h-4 w-4" />
            Check Out
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 rounded-xl overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-sm text-[#64748B]">Loading attendance...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#F8FAFC] dark:bg-slate-900 border-b border-[#E5E7EB] dark:border-slate-800 text-xs text-[#64748B]">
                <tr>
                  <th className="py-3 px-4 font-medium">Employee</th>
                  <th className="py-3 px-4 font-medium">Date</th>
                  <th className="py-3 px-4 font-medium">Check In (NPT)</th>
                  <th className="py-3 px-4 font-medium">Check Out (NPT)</th>
                  <th className="py-3 px-4 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB] dark:divide-slate-800">
                {records.map((rec) => (
                  <tr key={rec.id}>
                    <td className="py-3 px-4 font-medium text-[#111827] dark:text-white">
                      {rec.employee_name ?? rec.employee_id}
                    </td>
                    <td className="py-3 px-4 text-[#64748B]">{rec.attendance_date}</td>
                    <td className="py-3 px-4 text-[#64748B]">
                      {rec.check_in_at ? formatTimeNepal(rec.check_in_at) : '—'}
                    </td>
                    <td className="py-3 px-4 text-[#64748B]">
                      {rec.check_out_at ? formatTimeNepal(rec.check_out_at) : '—'}
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
                          rec.status === 'late'
                            ? 'bg-amber-50 text-amber-700'
                            : 'bg-emerald-50 text-emerald-700'
                        }`}
                      >
                        <Clock className="h-3 w-3" />
                        {rec.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
