import Link from 'next/link';
import { ArrowLeft, Mail, Phone, MapPin, Calendar, Building2, UserCheck } from 'lucide-react';
import { DEMO_EMPLOYEES } from '@/lib/demo-store';

export default async function EmployeeProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const employee = DEMO_EMPLOYEES.find((e) => e.id === id) ?? DEMO_EMPLOYEES[0];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link
          href="/employees"
          className="p-2 rounded-lg border border-[#E5E7EB] bg-white dark:bg-slate-950 text-[#64748B] hover:text-[#111827]"
        >
          <ArrowLeft className="h-4 w-4" />
        </Link>
        <div>
          <h1 className="text-xl font-semibold text-[#111827] dark:text-white">
            {employee.first_name} {employee.last_name}
          </h1>
          <p className="text-sm text-[#64748B]">
            {employee.job_title} · {employee.employee_code}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 rounded-xl p-5 space-y-4">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-full bg-[#2563EB]/10 text-[#2563EB] flex items-center justify-center font-semibold">
              {employee.first_name[0]}
              {employee.last_name[0]}
            </div>
            <div>
              <div className="font-medium text-[#111827] dark:text-white">
                {employee.first_name} {employee.last_name}
              </div>
              <span className="inline-flex px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700">
                {employee.employment_status}
              </span>
            </div>
          </div>

          <div className="space-y-2.5 pt-2 border-t border-[#E5E7EB] dark:border-slate-800 text-sm">
            <div className="flex items-center gap-2.5 text-[#64748B]">
              <Mail className="h-4 w-4 shrink-0" />
              <span className="truncate">{employee.email}</span>
            </div>
            <div className="flex items-center gap-2.5 text-[#64748B]">
              <Phone className="h-4 w-4 shrink-0" />
              <span>{employee.phone ?? 'Not provided'}</span>
            </div>
            <div className="flex items-center gap-2.5 text-[#64748B]">
              <MapPin className="h-4 w-4 shrink-0" />
              <span>{employee.address ?? 'Kathmandu, Nepal'}</span>
            </div>
            <div className="flex items-center gap-2.5 text-[#64748B]">
              <Building2 className="h-4 w-4 shrink-0" />
              <span>{employee.department_name}</span>
            </div>
            <div className="flex items-center gap-2.5 text-[#64748B]">
              <Calendar className="h-4 w-4 shrink-0" />
              <span>Joined {employee.joining_date}</span>
            </div>
            {employee.manager_name && (
              <div className="flex items-center gap-2.5 text-[#64748B]">
                <UserCheck className="h-4 w-4 shrink-0" />
                <span>Reports to {employee.manager_name}</span>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 rounded-xl p-5">
            <h2 className="text-sm font-semibold text-[#111827] dark:text-white mb-3">
              Skills & Expertise
            </h2>
            <div className="flex flex-wrap gap-2">
              {(employee.skills ?? ['TypeScript', 'Collaboration']).map((skill) => (
                <span
                  key={skill}
                  className="px-2.5 py-1 rounded-md text-xs font-medium bg-[#F8FAFC] dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 text-[#111827] dark:text-slate-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 rounded-xl p-5">
            <h2 className="text-sm font-semibold text-[#111827] dark:text-white mb-3">
              Emergency Contact
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
              <div>
                <div className="text-xs text-[#64748B]">Name</div>
                <div className="font-medium text-[#111827] dark:text-white mt-0.5">
                  {employee.emergency_contact_name ?? 'On file with HR'}
                </div>
              </div>
              <div>
                <div className="text-xs text-[#64748B]">Relationship</div>
                <div className="font-medium text-[#111827] dark:text-white mt-0.5">
                  {employee.emergency_contact_relation ?? '—'}
                </div>
              </div>
              <div>
                <div className="text-xs text-[#64748B]">Phone</div>
                <div className="font-medium text-[#111827] dark:text-white mt-0.5">
                  {employee.emergency_contact_phone ?? '—'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
