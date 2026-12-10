'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Building2, Lock, Mail, ShieldCheck, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';
import { isSupabaseBrowserConfigured } from '@/lib/supabase/client';
import type { RoleSlug } from '@/types/hrms';

const DEMO_ROLES: { slug: RoleSlug; label: string; desc: string }[] = [
  { slug: 'super_admin', label: 'Super Admin', desc: 'Full system administration & settings' },
  { slug: 'hr_admin', label: 'HR Administrator', desc: 'Employees, attendance, leave & KB' },
  { slug: 'hr_manager', label: 'HR Manager', desc: 'HR workflows & leave approvals' },
  { slug: 'department_manager', label: 'Department Manager', desc: 'Team overview & approvals' },
  { slug: 'employee', label: 'Employee', desc: 'Self-service, attendance & AI assistant' },
  { slug: 'finance_manager', label: 'Finance Manager', desc: 'Payroll, salaries & payslips' },
  { slug: 'recruitment_manager', label: 'Recruitment Manager', desc: 'Jobs, candidates & interviews' },
];

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const supabaseReady = isSupabaseBrowserConfigured();

  async function handleEmailLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'Authentication failed');
        return;
      }
      toast.success('Signed in successfully');
      router.push('/dashboard');
      router.refresh();
    } catch {
      toast.error('Network error while signing in');
    } finally {
      setLoading(false);
    }
  }

  async function handleDemoLogin(demoRole: RoleSlug) {
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ demoRole }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'Failed to start demo session');
        return;
      }
      toast.success(`Signed in as ${data.user.roleName}`);
      router.push('/dashboard');
      router.refresh();
    } catch {
      toast.error('Failed to start demo session');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <div className="h-11 w-11 rounded-xl bg-[#2563EB] flex items-center justify-center text-white shadow-sm">
            <Building2 className="h-6 w-6" />
          </div>
        </div>
        <h1 className="mt-4 text-center text-2xl font-semibold tracking-tight text-[#111827]">
          Cubix Tech Nepal
        </h1>
        <p className="mt-1 text-center text-sm text-[#64748B]">
          Enterprise HRMS & AI Company Assistant
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-6 border border-[#E5E7EB] rounded-xl shadow-xs">
          {supabaseReady ? (
            <form onSubmit={handleEmailLogin} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-[#111827] mb-1.5">
                  Work Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-2.5 h-4 w-4 text-[#64748B]" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@cubixtechnepal.com"
                    className="w-full pl-9 pr-3 py-2 text-sm border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#111827] mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-2.5 h-4 w-4 text-[#64748B]" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-9 pr-3 py-2 text-sm border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB]"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-medium transition-colors disabled:opacity-50"
              >
                {loading ? 'Signing in...' : 'Sign in'}
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          ) : (
            <div className="space-y-4">
              <div className="flex items-start gap-2.5 p-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 text-xs">
                <ShieldCheck className="h-4 w-4 shrink-0 mt-0.5 text-amber-600" />
                <div>
                  <span className="font-semibold">Development Mode Active:</span> Supabase
                  credentials are not configured. Select a role below to test RBAC, workflows, and
                  the AI Assistant.
                </div>
              </div>

              <div className="space-y-2">
                {DEMO_ROLES.map((role) => (
                  <button
                    key={role.slug}
                    type="button"
                    disabled={loading}
                    onClick={() => handleDemoLogin(role.slug)}
                    className="w-full flex items-center justify-between p-3 text-left rounded-lg border border-[#E5E7EB] hover:border-[#2563EB] hover:bg-[#F8FAFC] transition-colors group"
                  >
                    <div>
                      <div className="text-sm font-medium text-[#111827] group-hover:text-[#2563EB]">
                        {role.label}
                      </div>
                      <div className="text-xs text-[#64748B]">{role.desc}</div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-[#64748B] group-hover:text-[#2563EB]" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
