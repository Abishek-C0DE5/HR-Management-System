import { TrendingUp } from 'lucide-react';

export default function PerformancePage() {
  const reviews = [
    {
      id: 'rev-1',
      cycle: 'Q4 2026 Performance Review',
      status: 'In Progress',
      dueDate: '2026-12-20',
      rating: 'Pending',
    },
    {
      id: 'rev-2',
      cycle: 'Q2 2026 Mid-Year Review',
      status: 'Completed',
      dueDate: '2026-06-30',
      rating: '4.5 / 5.0',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-[#111827] dark:text-white">
          Performance Reviews
        </h1>
        <p className="text-sm text-[#64748B]">
          Review cycles, self-assessments, and manager feedback.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {reviews.map((rev) => (
          <div
            key={rev.id}
            className="bg-white dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 rounded-xl p-5"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-[#111827] dark:text-white">
                {rev.cycle}
              </span>
              <TrendingUp className="h-4 w-4 text-[#2563EB]" />
            </div>
            <div className="mt-3 flex items-center justify-between text-xs text-[#64748B]">
              <span>Due: {rev.dueDate}</span>
              <span>Rating: {rev.rating}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
