import { Target } from 'lucide-react';

export default function GoalsPage() {
  const goals = [
    {
      title: 'Complete HRMS & RAG Integration',
      cycle: 'Q4 2026',
      progress: 85,
      status: 'In Progress',
    },
    {
      title: 'Achieve 99.9% API Uptime',
      cycle: 'Q4 2026',
      progress: 100,
      status: 'Completed',
    },
    {
      title: 'Mentor 2 Junior Engineers',
      cycle: 'Q4 2026',
      progress: 60,
      status: 'In Progress',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-[#111827] dark:text-white">Goals & OKRs</h1>
        <p className="text-sm text-[#64748B]">Track individual and team objectives.</p>
      </div>

      <div className="space-y-3">
        {goals.map((g) => (
          <div
            key={g.title}
            className="bg-white dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 rounded-xl p-5"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Target className="h-4 w-4 text-[#2563EB]" />
                <span className="text-sm font-semibold text-[#111827] dark:text-white">
                  {g.title}
                </span>
              </div>
              <span className="text-xs text-[#64748B]">{g.cycle}</span>
            </div>
            <div className="mt-3 flex items-center gap-3">
              <div className="flex-1 h-2 bg-[#F8FAFC] dark:bg-slate-900 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#2563EB] rounded-full"
                  style={{ width: `${g.progress}%` }}
                />
              </div>
              <span className="text-xs font-medium text-[#64748B]">{g.progress}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
