import { redirect } from 'next/navigation';
import { getServerSession } from '@/lib/auth/session';
import { hasAnyPermission } from '@/lib/rbac';
import { formatNPR } from '@/lib/utils';

const PAYROLL_DATA = [
  {
    id: 'pr-001',
    employee: 'Bikash Maharjan',
    department: 'IT & Security',
    basic: 180000,
    allowances: 45000,
    deductions: 22500,
  },
  {
    id: 'pr-002',
    employee: 'Aarav Shrestha',
    department: 'Engineering',
    basic: 160000,
    allowances: 40000,
    deductions: 20000,
  },
  {
    id: 'pr-003',
    employee: 'Priya Adhikari',
    department: 'Human Resources',
    basic: 120000,
    allowances: 30000,
    deductions: 15000,
  },
  {
    id: 'pr-004',
    employee: 'Suman Tamang',
    department: 'Engineering',
    basic: 110000,
    allowances: 25000,
    deductions: 13500,
  },
];

export default async function PayrollPage() {
  const session = await getServerSession();
  if (!session) redirect('/login');
  if (!hasAnyPermission(session.permissions, ['payroll.view_all', 'payroll.manage'])) {
    redirect('/dashboard');
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-[#111827] dark:text-white">
          Payroll Management
        </h1>
        <p className="text-sm text-[#64748B]">
          Restricted module · Salary structures, tax/PF deductions, and monthly payroll runs (NPR).
        </p>
      </div>

      <div className="bg-white dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F8FAFC] dark:bg-slate-900 border-b border-[#E5E7EB] dark:border-slate-800 text-xs text-[#64748B]">
              <tr>
                <th className="py-3 px-4 font-medium">Employee</th>
                <th className="py-3 px-4 font-medium">Department</th>
                <th className="py-3 px-4 font-medium">Basic Salary</th>
                <th className="py-3 px-4 font-medium">Allowances</th>
                <th className="py-3 px-4 font-medium">Deductions (PF/Tax)</th>
                <th className="py-3 px-4 font-medium">Net Salary</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB] dark:divide-slate-800">
              {PAYROLL_DATA.map((row) => {
                const net = row.basic + row.allowances - row.deductions;
                return (
                  <tr key={row.id}>
                    <td className="py-3 px-4 font-medium text-[#111827] dark:text-white">
                      {row.employee}
                    </td>
                    <td className="py-3 px-4 text-[#64748B]">{row.department}</td>
                    <td className="py-3 px-4 text-[#64748B]">{formatNPR(row.basic)}</td>
                    <td className="py-3 px-4 text-[#64748B]">{formatNPR(row.allowances)}</td>
                    <td className="py-3 px-4 text-red-600">-{formatNPR(row.deductions)}</td>
                    <td className="py-3 px-4 font-semibold text-[#111827] dark:text-white">
                      {formatNPR(net)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
