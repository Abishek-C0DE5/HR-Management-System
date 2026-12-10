'use client';

import { useEffect, useState } from 'react';
import { CalendarDays, Check, Plus, X } from 'lucide-react';
import { toast } from 'sonner';
import type { LeaveRequest } from '@/types/hrms';

const LEAVE_TYPES = [
  { id: 'lt-annual', name: 'Annual Leave' },
  { id: 'lt-sick', name: 'Sick Leave' },
  { id: 'lt-casual', name: 'Casual Leave' },
  { id: 'lt-unpaid', name: 'Unpaid Leave' },
];

export default function LeavePage() {
  const [requests, setRequests] = useState<LeaveRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    leave_type_id: 'lt-annual',
    start_date: '',
    end_date: '',
    reason: '',
  });

  async function fetchLeaves() {
    setLoading(true);
    try {
      const res = await fetch('/api/leave');
      const data = await res.json();
      if (res.ok) setRequests(data.requests ?? []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchLeaves();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const lt = LEAVE_TYPES.find((t) => t.id === form.leave_type_id);
    const res = await fetch('/api/leave', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...form,
        leave_type_name: lt?.name ?? 'Annual Leave',
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      toast.error(data.error || 'Failed to submit leave request');
      return;
    }
    toast.success('Leave request submitted');
    setShowModal(false);
    setForm({ leave_type_id: 'lt-annual', start_date: '', end_date: '', reason: '' });
    fetchLeaves();
  }

  async function handleDecision(id: string, action: 'approved' | 'rejected') {
    const res = await fetch('/api/leave', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, action }),
    });
    const data = await res.json();
    if (!res.ok) {
      toast.error(data.error || 'Action not permitted');
      return;
    }
    toast.success(`Leave request ${action}`);
    fetchLeaves();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-[#111827] dark:text-white">
            Leave Management
          </h1>
          <p className="text-sm text-[#64748B]">
            Submit leave requests, track balances, and manage approvals.
          </p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-[#2563EB] text-white hover:bg-[#1D4ED8]"
        >
          <Plus className="h-4 w-4" />
          Apply for Leave
        </button>
      </div>

      <div className="bg-white dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 rounded-xl overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-sm text-[#64748B]">Loading leave requests...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#F8FAFC] dark:bg-slate-900 border-b border-[#E5E7EB] dark:border-slate-800 text-xs text-[#64748B]">
                <tr>
                  <th className="py-3 px-4 font-medium">Employee</th>
                  <th className="py-3 px-4 font-medium">Type</th>
                  <th className="py-3 px-4 font-medium">Dates</th>
                  <th className="py-3 px-4 font-medium">Days</th>
                  <th className="py-3 px-4 font-medium">Status</th>
                  <th className="py-3 px-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB] dark:divide-slate-800">
                {requests.map((req) => (
                  <tr key={req.id}>
                    <td className="py-3 px-4">
                      <div className="font-medium text-[#111827] dark:text-white">
                        {req.employee_name}
                      </div>
                      <div className="text-xs text-[#64748B]">{req.reason}</div>
                    </td>
                    <td className="py-3 px-4 text-[#64748B]">{req.leave_type_name}</td>
                    <td className="py-3 px-4 text-[#64748B]">
                      {req.start_date} → {req.end_date}
                    </td>
                    <td className="py-3 px-4 text-[#64748B]">{req.total_days}d</td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
                          req.status === 'approved'
                            ? 'bg-emerald-50 text-emerald-700'
                            : req.status === 'rejected'
                              ? 'bg-red-50 text-red-700'
                              : 'bg-amber-50 text-amber-700'
                        }`}
                      >
                        {req.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      {req.status === 'pending' && (
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            onClick={() => handleDecision(req.id, 'approved')}
                            className="p-1.5 rounded-md bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                            title="Approve"
                          >
                            <Check className="h-3.5 w-3.5" />
                          </button>
                          <button
                            onClick={() => handleDecision(req.id, 'rejected')}
                            className="p-1.5 rounded-md bg-red-50 text-red-700 hover:bg-red-100"
                            title="Reject"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 rounded-xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <CalendarDays className="h-4 w-4 text-[#2563EB]" />
                <h2 className="text-base font-semibold text-[#111827] dark:text-white">
                  Apply for Leave
                </h2>
              </div>
              <button onClick={() => setShowModal(false)} className="text-[#64748B]">
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#64748B] mb-1">Leave Type</label>
                <select
                  value={form.leave_type_id}
                  onChange={(e) => setForm({ ...form, leave_type_id: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-[#E5E7EB] rounded-lg"
                >
                  {LEAVE_TYPES.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#64748B] mb-1">
                    Start Date
                  </label>
                  <input
                    type="date"
                    required
                    value={form.start_date}
                    onChange={(e) => setForm({ ...form, start_date: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-[#E5E7EB] rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#64748B] mb-1">End Date</label>
                  <input
                    type="date"
                    required
                    value={form.end_date}
                    onChange={(e) => setForm({ ...form, end_date: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-[#E5E7EB] rounded-lg"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#64748B] mb-1">Reason</label>
                <textarea
                  required
                  rows={3}
                  value={form.reason}
                  onChange={(e) => setForm({ ...form, reason: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-[#E5E7EB] rounded-lg"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 text-xs font-medium border border-[#E5E7EB] rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-medium bg-[#2563EB] text-white rounded-lg"
                >
                  Submit Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
