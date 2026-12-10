import { GraduationCap } from 'lucide-react';

export default function TrainingPage() {
  const courses = [
    {
      title: 'Information Security & Phishing Awareness',
      category: 'Mandatory Compliance',
      status: 'Completed',
    },
    {
      title: 'Next.js & PostgreSQL Performance',
      category: 'Engineering',
      status: 'In Progress',
    },
    {
      title: 'Inclusive Leadership & Feedback',
      category: 'Management',
      status: 'Available',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-[#111827] dark:text-white">
          Training & Development
        </h1>
        <p className="text-sm text-[#64748B]">
          Compliance training, skill development, and certification programs.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {courses.map((c) => (
          <div
            key={c.title}
            className="bg-white dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 rounded-xl p-5"
          >
            <GraduationCap className="h-5 w-5 text-[#2563EB]" />
            <h2 className="mt-3 text-sm font-semibold text-[#111827] dark:text-white">
              {c.title}
            </h2>
            <div className="mt-1 text-xs text-[#64748B]">{c.category}</div>
            <div className="mt-3">
              <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700">
                {c.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
