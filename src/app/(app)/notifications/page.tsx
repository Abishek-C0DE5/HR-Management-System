import { Bell } from 'lucide-react';

export default function NotificationsPage() {
  const items = [
    {
      id: 'n1',
      title: 'Leave Request Approved',
      body: 'Your sick leave request for Dec 11 has been approved.',
      time: '2 hours ago',
    },
    {
      id: 'n2',
      title: 'Q4 Performance Cycle',
      body: 'Self-assessments are due by December 20, 2026.',
      time: '1 day ago',
    },
  ];

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-xl font-semibold text-[#111827] dark:text-white">Notifications</h1>
        <p className="text-sm text-[#64748B]">
          Real-time HR, leave, attendance, and company updates.
        </p>
      </div>

      <div className="bg-white dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 rounded-xl divide-y divide-[#E5E7EB] dark:divide-slate-800">
        {items.map((n) => (
          <div key={n.id} className="p-4 flex items-start gap-3">
            <Bell className="h-4 w-4 text-[#2563EB] mt-0.5 shrink-0" />
            <div className="flex-1">
              <div className="text-sm font-medium text-[#111827] dark:text-white">{n.title}</div>
              <div className="text-xs text-[#64748B] mt-0.5">{n.body}</div>
            </div>
            <span className="text-[11px] text-[#64748B]">{n.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
