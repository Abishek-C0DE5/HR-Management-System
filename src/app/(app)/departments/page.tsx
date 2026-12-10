import { Building2, Users } from 'lucide-react';
import { DEMO_DEPARTMENTS } from '@/lib/demo-store';

export default function DepartmentsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-[#111827] dark:text-white">Departments</h1>
        <p className="text-sm text-[#64748B]">
          Organizational units, department heads, and headcount distribution.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {DEMO_DEPARTMENTS.map((dept) => (
          <div
            key={dept.id}
            className="bg-white dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="h-9 w-9 rounded-lg bg-[#2563EB]/10 text-[#2563EB] flex items-center justify-center">
                  <Building2 className="h-4 w-4" />
                </div>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#F8FAFC] dark:bg-slate-900 text-[#64748B]">
                  {dept.code}
                </span>
              </div>
              <h2 className="mt-3 text-base font-semibold text-[#111827] dark:text-white">
                {dept.name}
              </h2>
              <p className="mt-1 text-xs text-[#64748B]">{dept.description}</p>
            </div>

            <div className="mt-4 pt-3 border-t border-[#E5E7EB] dark:border-slate-800 flex items-center justify-between text-xs">
              <span className="text-[#64748B]">
                Head: <strong className="text-[#111827] dark:text-white">{dept.head_name}</strong>
              </span>
              <span className="inline-flex items-center gap-1 text-[#64748B]">
                <Users className="h-3.5 w-3.5" />
                {dept.employee_count}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
