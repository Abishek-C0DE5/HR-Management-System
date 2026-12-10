'use client';

import { useEffect, useState } from 'react';
import { BookOpen, Trash2, Upload } from 'lucide-react';
import { toast } from 'sonner';
import type { KnowledgeDocument } from '@/types/hrms';

export default function KnowledgeBasePage() {
  const [docs, setDocs] = useState<KnowledgeDocument[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  async function fetchDocs() {
    setLoading(true);
    try {
      const res = await fetch('/api/knowledge-base');
      const data = await res.json();
      if (res.ok) setDocs(data.documents ?? []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchDocs();
  }, []);

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);
    formData.append('title', file.name.replace(/\.[^/.]+$/, ''));
    formData.append('category', 'Company Policies');
    formData.append('access_classification', 'internal');

    try {
      const res = await fetch('/api/knowledge-base', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'Upload failed');
        return;
      }
      toast.success('Document uploaded and indexed');
      fetchDocs();
    } catch {
      toast.error('Upload error');
    } finally {
      setUploading(false);
    }
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/knowledge-base?id=${id}`, { method: 'DELETE' });
    if (res.ok) {
      toast.success('Document deleted');
      fetchDocs();
    } else {
      toast.error('Failed to delete document');
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-[#111827] dark:text-white">
            Knowledge Base Management
          </h1>
          <p className="text-sm text-[#64748B]">
            Upload PDF, DOCX, or TXT documents for the RAG AI Assistant.
          </p>
        </div>
        <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-[#2563EB] text-white hover:bg-[#1D4ED8] cursor-pointer">
          <Upload className="h-4 w-4" />
          {uploading ? 'Processing...' : 'Upload Document'}
          <input
            type="file"
            accept=".pdf,.docx,.txt"
            className="hidden"
            onChange={handleUpload}
            disabled={uploading}
          />
        </label>
      </div>

      <div className="bg-white dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 rounded-xl overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-sm text-[#64748B]">Loading documents...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#F8FAFC] dark:bg-slate-900 border-b border-[#E5E7EB] dark:border-slate-800 text-xs text-[#64748B]">
                <tr>
                  <th className="py-3 px-4 font-medium">Document</th>
                  <th className="py-3 px-4 font-medium">Category</th>
                  <th className="py-3 px-4 font-medium">Access</th>
                  <th className="py-3 px-4 font-medium">Chunks</th>
                  <th className="py-3 px-4 font-medium">Status</th>
                  <th className="py-3 px-4 font-medium text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB] dark:divide-slate-800">
                {docs.map((doc) => (
                  <tr key={doc.id}>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2 font-medium text-[#111827] dark:text-white">
                        <BookOpen className="h-4 w-4 text-[#2563EB] shrink-0" />
                        {doc.title}
                      </div>
                      <div className="text-xs text-[#64748B] ml-6">{doc.file_name}</div>
                    </td>
                    <td className="py-3 px-4 text-[#64748B]">{doc.category}</td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded-md text-xs bg-[#F8FAFC] dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800">
                        {doc.access_classification}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-[#64748B]">{doc.chunk_count}</td>
                    <td className="py-3 px-4">
                      <span className="inline-flex px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700">
                        {doc.ingestion_status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => handleDelete(doc.id)}
                        className="p-1.5 text-[#64748B] hover:text-red-600"
                        title="Delete document"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
