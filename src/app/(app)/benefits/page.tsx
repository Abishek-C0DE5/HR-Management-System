import { HeartHandshake } from 'lucide-react';

export default function BenefitsPage() {
  const benefits = [
    {
      title: 'Social Security Fund (SSF) / Provident Fund',
      desc: '10% employer contribution + 10% employee contribution on basic salary.',
    },
    {
      title: 'Medical & Accidental Insurance',
      desc: 'Comprehensive health coverage for employees and immediate dependents.',
    },
    {
      title: 'Dashain Festival Allowance',
      desc: 'Annual festival bonus equivalent to 1 month of basic salary.',
    },
    {
      title: 'Learning & Certification Stipend',
      desc: 'Up to NPR 25,000 per year for courses, conferences, and certifications.',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-[#111827] dark:text-white">
          Employee Benefits
        </h1>
        <p className="text-sm text-[#64748B]">
          Cubix Tech Nepal compensation benefits, insurance, and allowances.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {benefits.map((b) => (
          <div
            key={b.title}
            className="bg-white dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 rounded-xl p-5"
          >
            <HeartHandshake className="h-5 w-5 text-[#2563EB]" />
            <h2 className="mt-3 text-sm font-semibold text-[#111827] dark:text-white">
              {b.title}
            </h2>
            <p className="mt-1 text-xs text-[#64748B]">{b.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
