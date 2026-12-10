'use client';

import { useState } from 'react';
import { ChevronDown, ChevronRight, User } from 'lucide-react';
import { DEMO_DEPARTMENTS, DEMO_EMPLOYEES } from '@/lib/demo-store';

export default function OrganizationPage() {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    'dept-eng': true,
    'dept-hr': true,
  });

  const toggle = (id: string) => setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-[#111827] dark:text-white">
          Organization Chart
        </h1>
        <p className="text-sm text-[#64748B]">
          Interactive reporting hierarchy and expandable department structures.
        </p>
      </div>

      <div className="bg-white dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 rounded-xl p-6 space-y-4">
        <div className="p-4 rounded-xl border border-[#2563EB]/30 bg-[#2563EB]/5 max-w-sm">
          <div className="text-xs font-medium text-[#2563EB]">Executive Leadership</div>
          <div className="text-sm font-semibold text-[#111827] dark:text-white mt-0.5">
            Bikash Maharjan
          </div>
          <div className="text-xs text-[#64748B]">Chief Technology Officer</div>
        </div>

        <div className="pl-4 sm:pl-8 border-l-2 border-[#E5E7EB] dark:border-slate-800 space-y-3">
          {DEMO_DEPARTMENTS.map((dept) => {
            const isOpen = !!expanded[dept.id];
            const members = DEMO_EMPLOYEES.filter((e) => e.department_id === dept.id);
            return (
              <div
                key={dept.id}
                className="border border-[#E5E7EB] dark:border-slate-800 rounded-lg overflow-hidden"
              >
                <button
                  onClick={() => toggle(dept.id)}
                  className="w-full flex items-center justify-between p-3.5 bg-[#F8FAFC] dark:bg-slate-900 text-left"
                >
                  <div className="flex items-center gap-2">
                    {isOpen ? (
                      <ChevronDown className="h-4 w-4 text-[#64748B]" />
                    ) : (
                      <ChevronRight className="h-4 w-4 text-[#64748B]" />
                    )}
                    <span className="text-sm font-semibold text-[#111827] dark:text-white">
                      {dept.name}
                    </span>
                    <span className="text-xs text-[#64748B]">· Head: {dept.head_name}</span>
                  </div>
                  <span className="text-xs font-medium text-[#64748B]">
                    {dept.employee_count} members
                  </span>
                </button>

                {isOpen && (
                  <div className="p-3.5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 bg-white dark:bg-slate-950">
                    {members.map((m) => (
                      <div
                        key={m.id}
                        className="flex items-center gap-2.5 p-2.5 rounded-lg border border-[#E5E7EB] dark:border-slate-800"
                      >
                        <User className="h-4 w-4 text-[#64748B] shrink-0" />
                        <div className="min-w-0">
                          <div className="text-xs font-medium text-[#111827] dark:text-white truncate">
                            {m.first_name} {m.last_name}
                          </div>
                          <div className="text-[11px] text-[#64748B] truncate">{m.job_title}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
