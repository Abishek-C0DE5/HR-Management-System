import { redirect } from 'next/navigation';
import { Shield } from 'lucide-react';
import { getServerSession } from '@/lib/auth/session';
import { hasPermission, ROLE_LABELS, ROLE_PERMISSIONS } from '@/lib/rbac';
import type { RoleSlug } from '@/types/hrms';

export default async function AdminRolesPage() {
  const session = await getServerSession();
  if (!session) redirect('/login');
  if (!hasPermission(session.permissions, 'admin.users')) redirect('/dashboard');

  const roles = Object.keys(ROLE_LABELS) as RoleSlug[];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-[#111827] dark:text-white">
          Roles & Permissions
        </h1>
        <p className="text-sm text-[#64748B]">
          Role-Based Access Control (RBAC) matrix enforced on backend APIs and RLS.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {roles.map((slug) => (
          <div
            key={slug}
            className="bg-white dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 rounded-xl p-5"
          >
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-[#2563EB]" />
              <h2 className="text-sm font-semibold text-[#111827] dark:text-white">
                {ROLE_LABELS[slug]}
              </h2>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {ROLE_PERMISSIONS[slug].map((perm) => (
                <span
                  key={perm}
                  className="px-2 py-0.5 rounded text-[11px] font-mono bg-[#F8FAFC] dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 text-[#64748B]"
                >
                  {perm}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
