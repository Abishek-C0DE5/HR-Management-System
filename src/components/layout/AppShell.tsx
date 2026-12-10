'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Briefcase,
  Bell,
  Users,
  Building2,
  Network,
  UserPlus,
  Clock,
  CalendarDays,
  CalendarClock,
  Wallet,
  FileText,
  HeartHandshake,
  TrendingUp,
  Target,
  GraduationCap,
  Bot,
  BookOpen,
  FolderOpen,
  UserCog,
  Shield,
  BarChart3,
  Settings,
  ScrollText,
  PanelLeftClose,
  PanelLeftOpen,
  LogOut,
  Menu,
  X,
  Moon,
  Sun,
} from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { hasAnyPermission } from '@/lib/rbac';
import type { PermissionCode, UserSession } from '@/types/hrms';

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  requiredPermissions?: PermissionCode[];
}

interface NavSection {
  title: string;
  items: NavItem[];
}

const NAV_SECTIONS: NavSection[] = [
  {
    title: 'WORKSPACE',
    items: [
      { label: 'Overview', href: '/dashboard', icon: LayoutDashboard },
      { label: 'My Workspace', href: '/workspace', icon: Briefcase },
      { label: 'Notifications', href: '/notifications', icon: Bell },
    ],
  },
  {
    title: 'PEOPLE',
    items: [
      {
        label: 'Employees',
        href: '/employees',
        icon: Users,
        requiredPermissions: ['employees.view'],
      },
      {
        label: 'Departments',
        href: '/departments',
        icon: Building2,
        requiredPermissions: ['departments.manage', 'employees.view'],
      },
      {
        label: 'Organization',
        href: '/organization',
        icon: Network,
        requiredPermissions: ['employees.view'],
      },
      {
        label: 'Recruitment',
        href: '/recruitment',
        icon: UserPlus,
        requiredPermissions: ['recruitment.manage'],
      },
    ],
  },
  {
    title: 'TIME & ATTENDANCE',
    items: [
      { label: 'Attendance', href: '/attendance', icon: Clock },
      { label: 'Leave Management', href: '/leave', icon: CalendarDays },
      {
        label: 'Work Schedules',
        href: '/schedules',
        icon: CalendarClock,
        requiredPermissions: ['attendance.manage', 'admin.settings'],
      },
    ],
  },
  {
    title: 'COMPENSATION',
    items: [
      {
        label: 'Payroll',
        href: '/payroll',
        icon: Wallet,
        requiredPermissions: ['payroll.view_all', 'payroll.manage'],
      },
      {
        label: 'Payslips',
        href: '/payslips',
        icon: FileText,
        requiredPermissions: ['payslips.view_own'],
      },
      { label: 'Benefits', href: '/benefits', icon: HeartHandshake },
    ],
  },
  {
    title: 'PERFORMANCE',
    items: [
      { label: 'Performance Reviews', href: '/performance', icon: TrendingUp },
      { label: 'Goals', href: '/goals', icon: Target },
      { label: 'Training', href: '/training', icon: GraduationCap },
    ],
  },
  {
    title: 'COMPANY KNOWLEDGE',
    items: [
      {
        label: 'AI Assistant',
        href: '/assistant',
        icon: Bot,
        requiredPermissions: ['knowledge.chat'],
      },
      {
        label: 'Knowledge Base',
        href: '/knowledge-base',
        icon: BookOpen,
        requiredPermissions: ['knowledge.manage'],
      },
      { label: 'Documents', href: '/documents', icon: FolderOpen },
    ],
  },
  {
    title: 'ADMINISTRATION',
    items: [
      {
        label: 'User Management',
        href: '/admin/users',
        icon: UserCog,
        requiredPermissions: ['admin.users'],
      },
      {
        label: 'Roles & Permissions',
        href: '/admin/roles',
        icon: Shield,
        requiredPermissions: ['admin.users'],
      },
      {
        label: 'Reports & Analytics',
        href: '/reports',
        icon: BarChart3,
        requiredPermissions: ['reports.view'],
      },
      {
        label: 'System Settings',
        href: '/settings',
        icon: Settings,
        requiredPermissions: ['admin.settings'],
      },
      {
        label: 'Audit Logs',
        href: '/admin/audit-logs',
        icon: ScrollText,
        requiredPermissions: ['admin.audit'],
      },
    ],
  },
];

export function AppShell({
  session,
  children,
}: {
  session: UserSession;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    toast.success('Signed out');
    router.push('/login');
    router.refresh();
  }

  function toggleDarkMode() {
    setDarkMode((prev) => {
      const next = !prev;
      if (typeof document !== 'undefined') {
        document.documentElement.classList.toggle('dark', next);
      }
      return next;
    });
  }

  const visibleSections = NAV_SECTIONS.map((section) => ({
    ...section,
    items: section.items.filter(
      (item) =>
        !item.requiredPermissions ||
        hasAnyPermission(session.permissions, item.requiredPermissions)
    ),
  })).filter((section) => section.items.length > 0);

  const SidebarContent = (
    <div className="flex flex-col h-full bg-white dark:bg-slate-950 border-r border-[#E5E7EB] dark:border-slate-800">
      <div className="h-14 flex items-center justify-between px-4 border-b border-[#E5E7EB] dark:border-slate-800">
        {!collapsed && (
          <Link href="/dashboard" className="flex items-center gap-2.5">
            <div className="h-7 w-7 rounded-lg bg-[#2563EB] flex items-center justify-center text-white text-xs font-bold">
              CT
            </div>
            <span className="font-semibold text-sm text-[#111827] dark:text-white tracking-tight">
              Cubix Tech Nepal
            </span>
          </Link>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="hidden lg:flex p-1.5 rounded-md text-[#64748B] hover:text-[#111827] hover:bg-[#F8FAFC] dark:hover:bg-slate-900"
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? (
            <PanelLeftOpen className="h-4 w-4" />
          ) : (
            <PanelLeftClose className="h-4 w-4" />
          )}
        </button>
        <button
          onClick={() => setMobileOpen(false)}
          className="lg:hidden p-1.5 rounded-md text-[#64748B]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto py-4 px-2.5 space-y-5">
        {visibleSections.map((section) => (
          <div key={section.title}>
            {!collapsed && (
              <div className="px-2.5 mb-1.5 text-[11px] font-semibold tracking-wider text-[#64748B] uppercase">
                {section.title}
              </div>
            )}
            <div className="space-y-0.5">
              {section.items.map((item) => {
                const Icon = item.icon;
                const active =
                  pathname === item.href ||
                  (item.href !== '/dashboard' && pathname.startsWith(item.href + '/'));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      'flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-sm font-medium transition-colors',
                      active
                        ? 'bg-[#2563EB]/10 text-[#2563EB]'
                        : 'text-[#64748B] hover:text-[#111827] hover:bg-[#F8FAFC] dark:hover:bg-slate-900 dark:hover:text-slate-100'
                    )}
                    title={collapsed ? item.label : undefined}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    {!collapsed && <span className="truncate">{item.label}</span>}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="p-3 border-t border-[#E5E7EB] dark:border-slate-800">
        {!collapsed && (
          <div className="mb-2 px-2 py-1.5 rounded-lg bg-[#F8FAFC] dark:bg-slate-900">
            <div className="text-xs font-medium text-[#111827] dark:text-white truncate">
              {session.fullName}
            </div>
            <div className="text-[11px] text-[#64748B] truncate">{session.roleName}</div>
          </div>
        )}
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-sm font-medium text-[#64748B] hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
          title="Sign out"
        >
          <LogOut className="h-4 w-4 shrink-0" />
          {!collapsed && <span>Sign out</span>}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-slate-900 flex">
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          'hidden lg:block shrink-0 transition-all duration-200',
          collapsed ? 'w-16' : 'w-64'
        )}
      >
        <div className="sticky top-0 h-screen">{SidebarContent}</div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/30"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative w-64 max-w-[80vw] h-full z-10">{SidebarContent}</div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 bg-white dark:bg-slate-950 border-b border-[#E5E7EB] dark:border-slate-800 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-1.5 rounded-md text-[#64748B] hover:bg-[#F8FAFC]"
            >
              <Menu className="h-5 w-5" />
            </button>
            {session.isDemoMode && (
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-amber-50 text-amber-800 border border-amber-200">
                Development Mode
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg text-[#64748B] hover:text-[#111827] hover:bg-[#F8FAFC] dark:hover:bg-slate-900"
              title="Toggle theme"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <Link
              href="/assistant"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#2563EB] text-white hover:bg-[#1D4ED8] transition-colors"
            >
              <Bot className="h-3.5 w-3.5" />
              AI Assistant
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
