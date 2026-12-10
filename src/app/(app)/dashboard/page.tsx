import Link from 'next/link';
import {
  Users,
  UserCheck,
  UserPlus,
  CalendarClock,
  Clock,
  CalendarDays,
  FileText,
  Bot,
  ArrowUpRight,
} from 'lucide-react';
import { getServerSession } from '@/lib/auth/session';
import { DEMO_DEPARTMENTS, DEMO_EMPLOYEES, DEMO_LEAVE_REQUESTS } from '@/lib/demo-store';

export default async function DashboardPage() {
  const session = await getServerSession();
  if (!session) return null;

  const isAdminOrHR =
    session.role === 'super_admin' ||
    session.role === 'hr_admin' ||
    session.role === 'hr_manager';
  const isManager = session.role === 'department_manager';

  const totalEmployees = DEMO_DEPARTMENTS.reduce((sum, d) => sum + d.employee_count, 0);
  const pendingLeaves = DEMO_LEAVE_REQUESTS.filter((l) => l.status === 'pending');

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-[#111827] dark:text-white">
            Welcome back, {session.fullName.split(' ')[0]}
          </h1>
          <p className="text-sm text-[#64748B]">
            {session.roleName} · {session.departmentName ?? 'Cubix Tech Nepal'}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/leave"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-white dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 text-[#111827] dark:text-white hover:bg-[#F8FAFC]"
          >
            <CalendarDays className="h-3.5 w-3.5" />
            Request Leave
          </Link>
          <Link
            href="/attendance"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-[#2563EB] text-white hover:bg-[#1D4ED8]"
          >
            <Clock className="h-3.5 w-3.5" />
            Check In / Out
          </Link>
        </div>
      </div>

      {/* Role-Specific KPI Cards */}
      {isAdminOrHR ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Total Employees"
            value={String(totalEmployees)}
            subtitle="Across 6 departments"
            icon={Users}
          />
          <StatCard
            title="Active Today"
            value="96"
            subtitle="92.3% attendance rate"
            icon={UserCheck}
          />
          <StatCard
            title="Pending Leave"
            value={String(pendingLeaves.length)}
            subtitle="Awaiting approval"
            icon={CalendarClock}
          />
          <StatCard
            title="Open Positions"
            value="5"
            subtitle="Engineering & Product"
            icon={UserPlus}
          />
        </div>
      ) : isManager ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Team Members"
            value="48"
            subtitle={session.departmentName ?? 'Department'}
            icon={Users}
          />
          <StatCard
            title="Team Present"
            value="44"
            subtitle="4 on approved leave / remote"
            icon={UserCheck}
          />
          <StatCard
            title="Pending Approvals"
            value={String(pendingLeaves.length)}
            subtitle="Leave requests"
            icon={CalendarClock}
          />
          <StatCard
            title="Upcoming Reviews"
            value="6"
            subtitle="Q4 Performance Cycle"
            icon={FileText}
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Today's Status"
            value="Checked In"
            subtitle="09:30 AM NPT"
            icon={Clock}
          />
          <StatCard
            title="Annual Leave"
            value="14 days"
            subtitle="Remaining of 18 days"
            icon={CalendarDays}
          />
          <StatCard
            title="Sick Leave"
            value="11 days"
            subtitle="Remaining of 12 days"
            icon={CalendarClock}
          />
          <StatCard
            title="Latest Payslip"
            value="Nov 2026"
            subtitle="Processed & available"
            icon={FileText}
          />
        </div>
      )}

      {/* Concise Role-Relevant Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-[#111827] dark:text-white">
              {isAdminOrHR
                ? 'Department Distribution'
                : isManager
                  ? 'Pending Team Leave Requests'
                  : 'Company Announcements'}
            </h2>
            <Link
              href={isAdminOrHR ? '/departments' : isManager ? '/leave' : '/notifications'}
              className="text-xs text-[#2563EB] hover:underline inline-flex items-center gap-1"
            >
              View all <ArrowUpRight className="h-3 w-3" />
            </Link>
          </div>

          {isAdminOrHR ? (
            <div className="space-y-3">
              {DEMO_DEPARTMENTS.map((dept) => (
                <div key={dept.id} className="flex items-center justify-between text-sm">
                  <div>
                    <span className="font-medium text-[#111827] dark:text-white">
                      {dept.name}
                    </span>
                    <span className="ml-2 text-xs text-[#64748B]">({dept.code})</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-28 h-2 bg-[#F8FAFC] dark:bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#2563EB] rounded-full"
                        style={{
                          width: `${Math.min(100, Math.round((dept.employee_count / totalEmployees) * 100))}%`,
                        }}
                      />
                    </div>
                    <span className="text-xs font-medium text-[#64748B] w-8 text-right">
                      {dept.employee_count}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : isManager ? (
            <div className="divide-y divide-[#E5E7EB] dark:divide-slate-800">
              {pendingLeaves.map((req) => (
                <div key={req.id} className="py-3 flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium text-[#111827] dark:text-white">
                      {req.employee_name}
                    </div>
                    <div className="text-xs text-[#64748B]">
                      {req.leave_type_name} · {req.start_date} to {req.end_date} ({req.total_days}d)
                    </div>
                  </div>
                  <Link
                    href="/leave"
                    className="px-2.5 py-1 rounded-md text-xs font-medium bg-[#2563EB]/10 text-[#2563EB]"
                  >
                    Review
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              <div className="p-3.5 rounded-lg bg-[#F8FAFC] dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800">
                <div className="text-sm font-medium text-[#111827] dark:text-white">
                  Q4 Performance Review Cycle Open
                </div>
                <p className="text-xs text-[#64748B] mt-1">
                  Please submit your self-assessment in the Performance Reviews module before Dec 20.
                </p>
              </div>
              <div className="p-3.5 rounded-lg bg-[#F8FAFC] dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800">
                <div className="text-sm font-medium text-[#111827] dark:text-white">
                  Updated Hybrid Work Guidelines
                </div>
                <p className="text-xs text-[#64748B] mt-1">
                  Ask the AI Company Assistant about our 2026 hybrid work and leave policies.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* AI Assistant Quick Card */}
        <div className="bg-white dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between">
          <div>
            <div className="h-9 w-9 rounded-lg bg-[#2563EB]/10 text-[#2563EB] flex items-center justify-center mb-3">
              <Bot className="h-5 w-5" />
            </div>
            <h2 className="text-sm font-semibold text-[#111827] dark:text-white">
              AI Company Assistant
            </h2>
            <p className="text-xs text-[#64748B] mt-1.5 leading-relaxed">
              Get instant, grounded answers on Cubix Tech Nepal policies, leave entitlements,
              working hours, and onboarding procedures with document citations.
            </p>
          </div>
          <Link
            href="/assistant"
            className="mt-5 w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#2563EB] text-white text-xs font-medium hover:bg-[#1D4ED8] transition-colors"
          >
            Ask AI Assistant
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {isAdminOrHR && (
        <div className="bg-white dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 rounded-xl p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-[#111827] dark:text-white">
              Recent Employees
            </h2>
            <Link href="/employees" className="text-xs text-[#2563EB] hover:underline">
              Open Directory
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#E5E7EB] dark:border-slate-800 text-xs text-[#64748B]">
                  <th className="pb-2 font-medium">Employee</th>
                  <th className="pb-2 font-medium">Department</th>
                  <th className="pb-2 font-medium">Role</th>
                  <th className="pb-2 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB] dark:divide-slate-800">
                {DEMO_EMPLOYEES.slice(0, 5).map((emp) => (
                  <tr key={emp.id}>
                    <td className="py-2.5 font-medium text-[#111827] dark:text-white">
                      {emp.first_name} {emp.last_name}
                    </td>
                    <td className="py-2.5 text-[#64748B]">{emp.department_name}</td>
                    <td className="py-2.5 text-[#64748B]">{emp.job_title}</td>
                    <td className="py-2.5">
                      <span className="inline-flex px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700">
                        {emp.employment_status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
}: {
  title: string;
  value: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}) {
  return (
    <div className="bg-white dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 rounded-xl p-5">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-[#64748B]">{title}</span>
        <Icon className="h-4 w-4 text-[#64748B]" />
      </div>
      <div className="mt-2 text-2xl font-semibold text-[#111827] dark:text-white">{value}</div>
      <div className="mt-1 text-xs text-[#64748B]">{subtitle}</div>
    </div>
  );
}
