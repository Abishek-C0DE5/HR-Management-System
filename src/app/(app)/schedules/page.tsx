import { CalendarClock, Clock } from 'lucide-react';

export default function SchedulesPage() {
  const schedules = [
    {
      id: 'ws-1',
      name: 'Kathmandu Standard (Mon–Fri)',
      timezone: 'Asia/Kathmandu (NPT)',
      hours: '09:30 AM – 06:00 PM',
      grace: '15 minutes',
      default: true,
    },
    {
      id: 'ws-2',
      name: 'Engineering Hybrid Shift',
      timezone: 'Asia/Kathmandu (NPT)',
      hours: '10:00 AM – 06:30 PM',
      grace: '15 minutes',
      default: false,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-[#111827] dark:text-white">
          Work Schedules
        </h1>
        <p className="text-sm text-[#64748B]">
          Configurable company work schedules, grace periods, and Nepal Standard Time.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {schedules.map((s) => (
          <div
            key={s.id}
            className="bg-white dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 rounded-xl p-5 space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CalendarClock className="h-4 w-4 text-[#2563EB]" />
                <span className="text-sm font-semibold text-[#111827] dark:text-white">
                  {s.name}
                </span>
              </div>
              {s.default && (
                <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700">
                  Default
                </span>
              )}
            </div>
            <div className="text-xs text-[#64748B] space-y-1">
              <div className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" />
                <span>{s.hours}</span>
              </div>
              <div>Timezone: {s.timezone}</div>
              <div>Grace Period: {s.grace}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
