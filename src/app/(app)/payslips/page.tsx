import { FileText } from 'lucide-react';
import { getServerSession } from '@/lib/auth/session';
import { formatNPR } from '@/lib/utils';

export default async function PayslipsPage() {
  const session = await getServerSession();
  if (!session) return null;

  const payslips = [
    { id: 'PS-2026-11', month: 'November 2026', gross: 135000, deductions: 13500, net: 121500 },
    { id: 'PS-2026-10', month: 'October 2026', gross: 135000, deductions: 13500, net: 121500 },
    { id: 'PS-2026-09', month: 'September 2026', gross: 135000, deductions: 13500, net: 121500 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-[#111827] dark:text-white">My Payslips</h1>
        <p className="text-sm text-[#64748B]">
          Personal salary statements for {session.fullName}.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {payslips.map((ps) => (
          <div
            key={ps.id}
            className="bg-white dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 rounded-xl p-5 space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-[#111827] dark:text-white">
                {ps.month}
              </span>
              <FileText className="h-4 w-4 text-[#2563EB]" />
            </div>
            <div className="text-xs font-mono text-[#64748B]">{ps.id}</div>
            <div className="pt-2 border-t border-[#E5E7EB] dark:border-slate-800 space-y-1 text-xs">
              <div className="flex justify-between">
                <span className="text-[#64748B]">Gross</span>
                <span className="text-[#111827] dark:text-white">{formatNPR(ps.gross)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#64748B]">Deductions</span>
                <span className="text-red-600">-{formatNPR(ps.deductions)}</span>
              </div>
              <div className="flex justify-between font-semibold pt-1">
                <span className="text-[#111827] dark:text-white">Net Pay</span>
                <span className="text-[#2563EB]">{formatNPR(ps.net)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
