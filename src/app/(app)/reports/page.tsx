'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { DEMO_DEPARTMENTS } from '@/lib/demo-store';

export default function ReportsPage() {
  const data = DEMO_DEPARTMENTS.map((d) => ({
    name: d.code,
    employees: d.employee_count,
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-[#111827] dark:text-white">
          Reports & Analytics
        </h1>
        <p className="text-sm text-[#64748B]">
          Authorized workforce headcount, department distribution, and attendance trends.
        </p>
      </div>

      <div className="bg-white dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 rounded-xl p-6">
        <h2 className="text-sm font-semibold text-[#111827] dark:text-white mb-4">
          Headcount by Department
        </h2>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="employees" fill="#2563EB" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
