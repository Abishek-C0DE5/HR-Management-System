import { redirect } from 'next/navigation';
import { getServerSession } from '@/lib/auth/session';
import { hasPermission } from '@/lib/rbac';

const AUDIT_LOGS = [
  {
    id: 'al-1',
    actor: 'Priya Adhikari',
    action: 'leave.approved',
    resource: 'leave_requests/lr-002',
    time: '2026-12-10 10:15 NPT',
  },
  {
    id: 'al-2',
    actor: 'Bikash Maharjan',
    action: 'knowledge_base.uploaded',
    resource: 'documents/doc-001',
    time: '2026-12-09 16:40 NPT',
  },
  {
    id: 'al-3',
    actor: 'Ramesh Thapa',
    action: 'payroll.processed',
    resource: 'payroll_runs/2026-11',
    time: '2026-12-01 14:20 NPT',
  },
];

export default async function AuditLogsPage() {
  const session = await getServerSession();
  if (!session) redirect('/login');
  if (!hasPermission(session.permissions, 'admin.audit')) redirect('/dashboard');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-[#111827] dark:text-white">Audit Logs</h1>
        <p className="text-sm text-[#64748B]">
          Immutable log of sensitive administrative, HR, and payroll operations.
        </p>
      </div>

      <div className="bg-white dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 rounded-xl overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#F8FAFC] dark:bg-slate-900 border-b border-[#E5E7EB] dark:border-slate-800 text-xs text-[#64748B]">
            <tr>
              <th className="py-3 px-4 font-medium">Actor</th>
              <th className="py-3 px-4 font-medium">Action</th>
              <th className="py-3 px-4 font-medium">Resource</th>
              <th className="py-3 px-4 font-medium">Timestamp</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E7EB] dark:divide-slate-800">
            {AUDIT_LOGS.map((log) => (
              <tr key={log.id}>
                <td className="py-3 px-4 font-medium text-[#111827] dark:text-white">
                  {log.actor}
                </td>
                <td className="py-3 px-4 font-mono text-xs text-[#2563EB]">{log.action}</td>
                <td className="py-3 px-4 font-mono text-xs text-[#64748B]">{log.resource}</td>
                <td className="py-3 px-4 text-xs text-[#64748B]">{log.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
