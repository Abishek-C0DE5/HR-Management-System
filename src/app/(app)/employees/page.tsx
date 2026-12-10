'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Plus, Search, Users, X } from 'lucide-react';
import { toast } from 'sonner';
import type { Employee } from '@/types/hrms';
import { DEMO_DEPARTMENTS } from '@/lib/demo-store';

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [departmentId, setDepartmentId] = useState('');
  const [status, setStatus] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  const [form, setForm] = useState({
    employee_code: '',
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    department_id: 'dept-eng',
    job_title: '',
    joining_date: new Date().toISOString().split('T')[0],
  });

  async function fetchEmployees() {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.set('search', search);
      if (departmentId) params.set('department_id', departmentId);
      if (status) params.set('status', status);

      const res = await fetch(`/api/employees?${params.toString()}`);
      const data = await res.json();
      if (res.ok) {
        setEmployees(data.employees ?? []);
      } else {
        toast.error(data.error || 'Failed to load employees');
      }
    } catch {
      toast.error('Network error loading employees');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchEmployees();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, departmentId, status]);

  async function handleCreateEmployee(e: React.FormEvent) {
    e.preventDefault();
    try {
      const res = await fetch('/api/employees', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'Failed to create employee');
        return;
      }
      toast.success('Employee added successfully');
      setShowAddModal(false);
      setForm({
        employee_code: '',
        first_name: '',
        last_name: '',
        email: '',
        phone: '',
        department_id: 'dept-eng',
        job_title: '',
        joining_date: new Date().toISOString().split('T')[0],
      });
      fetchEmployees();
    } catch {
      toast.error('Failed to create employee');
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-[#111827] dark:text-white">
            Employee Directory
          </h1>
          <p className="text-sm text-[#64748B]">
            Manage Cubix Tech Nepal employee records, departments, and status.
          </p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-[#2563EB] text-white hover:bg-[#1D4ED8]"
        >
          <Plus className="h-4 w-4" />
          Add Employee
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 rounded-xl p-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-[#64748B]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email, ID, or job title..."
            className="w-full pl-9 pr-3 py-2 text-sm border border-[#E5E7EB] dark:border-slate-800 rounded-lg bg-transparent focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
          />
        </div>
        <select
          value={departmentId}
          onChange={(e) => setDepartmentId(e.target.value)}
          className="px-3 py-2 text-sm border border-[#E5E7EB] dark:border-slate-800 rounded-lg bg-white dark:bg-slate-950"
        >
          <option value="">All Departments</option>
          {DEMO_DEPARTMENTS.map((d) => (
            <option key={d.id} value={d.id}>
              {d.name}
            </option>
          ))}
        </select>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="px-3 py-2 text-sm border border-[#E5E7EB] dark:border-slate-800 rounded-lg bg-white dark:bg-slate-950"
        >
          <option value="">All Statuses</option>
          <option value="active">Active</option>
          <option value="probation">Probation</option>
          <option value="on_leave">On Leave</option>
          <option value="resigned">Resigned</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 rounded-xl overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-sm text-[#64748B]">Loading employees...</div>
        ) : employees.length === 0 ? (
          <div className="p-10 text-center">
            <Users className="h-8 w-8 text-[#64748B] mx-auto mb-2" />
            <div className="text-sm font-medium text-[#111827] dark:text-white">
              No employees found
            </div>
            <p className="text-xs text-[#64748B] mt-1">
              Try adjusting your search or filter criteria.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#F8FAFC] dark:bg-slate-900 border-b border-[#E5E7EB] dark:border-slate-800 text-xs text-[#64748B]">
                <tr>
                  <th className="py-3 px-4 font-medium">ID</th>
                  <th className="py-3 px-4 font-medium">Employee</th>
                  <th className="py-3 px-4 font-medium">Department</th>
                  <th className="py-3 px-4 font-medium">Job Title</th>
                  <th className="py-3 px-4 font-medium">Status</th>
                  <th className="py-3 px-4 font-medium text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB] dark:divide-slate-800">
                {employees.map((emp) => (
                  <tr key={emp.id} className="hover:bg-[#F8FAFC]/60 dark:hover:bg-slate-900/50">
                    <td className="py-3 px-4 text-xs font-mono text-[#64748B]">
                      {emp.employee_code}
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-medium text-[#111827] dark:text-white">
                        {emp.first_name} {emp.last_name}
                      </div>
                      <div className="text-xs text-[#64748B]">{emp.email}</div>
                    </td>
                    <td className="py-3 px-4 text-[#64748B]">{emp.department_name ?? '—'}</td>
                    <td className="py-3 px-4 text-[#64748B]">{emp.job_title}</td>
                    <td className="py-3 px-4">
                      <span className="inline-flex px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700">
                        {emp.employment_status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <Link
                        href={`/employees/${emp.id}`}
                        className="text-xs font-medium text-[#2563EB] hover:underline"
                      >
                        View Profile
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add Employee Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 rounded-xl max-w-lg w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-semibold text-[#111827] dark:text-white">
                Add New Employee
              </h2>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-1 text-[#64748B] hover:text-[#111827]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleCreateEmployee} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#64748B] mb-1">
                    Employee Code
                  </label>
                  <input
                    required
                    value={form.employee_code}
                    onChange={(e) => setForm({ ...form, employee_code: e.target.value })}
                    placeholder="CTN-105"
                    className="w-full px-3 py-2 text-sm border border-[#E5E7EB] rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#64748B] mb-1">
                    Joining Date
                  </label>
                  <input
                    type="date"
                    required
                    value={form.joining_date}
                    onChange={(e) => setForm({ ...form, joining_date: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-[#E5E7EB] rounded-lg"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#64748B] mb-1">
                    First Name
                  </label>
                  <input
                    required
                    value={form.first_name}
                    onChange={(e) => setForm({ ...form, first_name: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-[#E5E7EB] rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#64748B] mb-1">
                    Last Name
                  </label>
                  <input
                    required
                    value={form.last_name}
                    onChange={(e) => setForm({ ...form, last_name: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-[#E5E7EB] rounded-lg"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#64748B] mb-1">Work Email</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="name@cubixtechnepal.com"
                  className="w-full px-3 py-2 text-sm border border-[#E5E7EB] rounded-lg"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#64748B] mb-1">
                    Department
                  </label>
                  <select
                    value={form.department_id}
                    onChange={(e) => setForm({ ...form, department_id: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-[#E5E7EB] rounded-lg"
                  >
                    {DEMO_DEPARTMENTS.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#64748B] mb-1">Job Title</label>
                  <input
                    required
                    value={form.job_title}
                    onChange={(e) => setForm({ ...form, job_title: e.target.value })}
                    placeholder="Software Engineer"
                    className="w-full px-3 py-2 text-sm border border-[#E5E7EB] rounded-lg"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-xs font-medium border border-[#E5E7EB] rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-medium bg-[#2563EB] text-white rounded-lg hover:bg-[#1D4ED8]"
                >
                  Save Employee
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
