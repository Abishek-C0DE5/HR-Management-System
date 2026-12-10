import { FolderOpen, FileText } from 'lucide-react';
import { DEMO_DOCUMENTS } from '@/lib/demo-store';

export default function DocumentsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-[#111827] dark:text-white">
          Company Documents
        </h1>
        <p className="text-sm text-[#64748B]">
          Authorized company handbooks, policies, and guidelines.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {DEMO_DOCUMENTS.map((doc) => (
          <div
            key={doc.id}
            className="bg-white dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 rounded-xl p-5 space-y-2"
          >
            <div className="flex items-center justify-between">
              <FolderOpen className="h-5 w-5 text-[#2563EB]" />
              <span className="text-[11px] uppercase font-mono text-[#64748B]">
                {doc.file_type}
              </span>
            </div>
            <h2 className="text-sm font-semibold text-[#111827] dark:text-white">{doc.title}</h2>
            <div className="text-xs text-[#64748B] flex items-center gap-1.5">
              <FileText className="h-3.5 w-3.5" />
              <span>{doc.category}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
