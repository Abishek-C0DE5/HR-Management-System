import { redirect } from 'next/navigation';
import { getServerSession } from '@/lib/auth/session';
import { hasPermission } from '@/lib/rbac';
import { DEMO_EMPLOYEES } from '@/lib/demo-store';

export default async function AdminUsersPage() {
  const session = await getServerSession();
  if (!session) redirect('/login');
  if (!hasPermission(session.permissions, 'admin.users')) redirect('/dashboard');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-[#111827] dark:text-white">
          User Management
        </h1>
        <p className="text-sm text-[#64748B]">
          Manage system accounts, active status, and role assignments.
        </p>
      </div>

      <div className="bg-white dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 rounded-xl overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#F8FAFC] dark:bg-slate-900 border-b border-[#E5E7EB] dark:border-slate-800 text-xs text-[#64748B]">
            <tr>
              <th className="py-3 px-4 font-medium">User</th>
              <th className="py-3 px-4 font-medium">Email</th>
              <th className="py-3 px-4 font-medium">Department</th>
              <th className="py-3 px-4 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E7EB] dark:divide-slate-800">
            {DEMO_EMPLOYEES.map((emp) => (
              <tr key={emp.id}>
                <td className="py-3 px-4 font-medium text-[#111827] dark:text-white">
                  {emp.first_name} {emp.last_name}
                </td>
                <td className="py-3 px-4 text-[#64748B]">{emp.email}</td>
                <td className="py-3 px-4 text-[#64748B]">{emp.department_name}</td>
                <td className="py-3 px-4">
                  <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700">
                    Active
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
