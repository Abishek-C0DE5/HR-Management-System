import Link from 'next/link';
import { Clock, CalendarDays, FileText, Bot, Target } from 'lucide-react';
import { getServerSession } from '@/lib/auth/session';

export default async function WorkspacePage() {
  const session = await getServerSession();
  if (!session) return null;

  const quickLinks = [
    { label: 'Mark Attendance', href: '/attendance', icon: Clock, desc: 'Check in or out (NPT)' },
    { label: 'Request Leave', href: '/leave', icon: CalendarDays, desc: 'Submit time-off request' },
    { label: 'My Payslips', href: '/payslips', icon: FileText, desc: 'View salary statements' },
    { label: 'My Goals', href: '/goals', icon: Target, desc: 'Track Q4 objectives' },
    { label: 'AI Assistant', href: '/assistant', icon: Bot, desc: 'Ask company policy questions' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-[#111827] dark:text-white">My Workspace</h1>
        <p className="text-sm text-[#64748B]">
          Personal hub for {session.fullName} · {session.jobTitle}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {quickLinks.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="bg-white dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 rounded-xl p-5 hover:border-[#2563EB] transition-colors"
            >
              <Icon className="h-5 w-5 text-[#2563EB]" />
              <div className="mt-3 text-sm font-semibold text-[#111827] dark:text-white">
                {item.label}
              </div>
              <div className="mt-1 text-xs text-[#64748B]">{item.desc}</div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
