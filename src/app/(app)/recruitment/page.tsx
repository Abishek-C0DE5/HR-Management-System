import { redirect } from 'next/navigation';
import { getServerSession } from '@/lib/auth/session';
import { hasPermission } from '@/lib/rbac';

const JOBS = [
  {
    id: 'job-1',
    title: 'Senior Next.js Engineer',
    department: 'Engineering',
    location: 'Kathmandu (Hybrid)',
    applicants: 18,
    stage: 'Interview',
  },
  {
    id: 'job-2',
    title: 'Product Designer',
    department: 'Product & Design',
    location: 'Kathmandu (Hybrid)',
    applicants: 12,
    stage: 'Shortlisted',
  },
  {
    id: 'job-3',
    title: 'DevOps Engineer',
    department: 'IT & Security',
    location: 'Kathmandu (On-site)',
    applicants: 9,
    stage: 'Screening',
  },
];

export default async function RecruitmentPage() {
  const session = await getServerSession();
  if (!session) redirect('/login');
  if (!hasPermission(session.permissions, 'recruitment.manage')) redirect('/dashboard');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-[#111827] dark:text-white">Recruitment</h1>
        <p className="text-sm text-[#64748B]">
          Job openings, applicant tracking pipeline, and interview scheduling.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {JOBS.map((job) => (
          <div
            key={job.id}
            className="bg-white dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 rounded-xl p-5"
          >
            <div className="text-xs font-medium text-[#2563EB]">{job.department}</div>
            <h2 className="mt-1 text-base font-semibold text-[#111827] dark:text-white">
              {job.title}
            </h2>
            <div className="mt-1 text-xs text-[#64748B]">{job.location}</div>
            <div className="mt-4 pt-3 border-t border-[#E5E7EB] dark:border-slate-800 flex items-center justify-between text-xs">
              <span className="text-[#64748B]">{job.applicants} applicants</span>
              <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 font-medium">
                {job.stage}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
