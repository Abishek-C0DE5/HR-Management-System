'use client';

import { useState } from 'react';
import { toast } from 'sonner';

export default function SettingsPage() {
  const [companyName, setCompanyName] = useState('Cubix Tech Nepal');
  const [timezone, setTimezone] = useState('Asia/Kathmandu');
  const [threshold, setThreshold] = useState('0.65');

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    toast.success('System settings saved');
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-xl font-semibold text-[#111827] dark:text-white">
          System Settings
        </h1>
        <p className="text-sm text-[#64748B]">
          Company configuration, Nepal timezone, and AI RAG retrieval parameters.
        </p>
      </div>

      <form
        onSubmit={handleSave}
        className="bg-white dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 rounded-xl p-6 space-y-4"
      >
        <div>
          <label className="block text-xs font-medium text-[#64748B] mb-1">Company Name</label>
          <input
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            className="w-full px-3 py-2 text-sm border border-[#E5E7EB] rounded-lg"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-[#64748B] mb-1">Timezone</label>
          <input
            value={timezone}
            onChange={(e) => setTimezone(e.target.value)}
            className="w-full px-3 py-2 text-sm border border-[#E5E7EB] rounded-lg"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-[#64748B] mb-1">
            AI Similarity Threshold (0.0 – 1.0)
          </label>
          <input
            value={threshold}
            onChange={(e) => setThreshold(e.target.value)}
            className="w-full px-3 py-2 text-sm border border-[#E5E7EB] rounded-lg"
          />
        </div>
        <button
          type="submit"
          className="px-4 py-2 rounded-lg text-xs font-medium bg-[#2563EB] text-white hover:bg-[#1D4ED8]"
        >
          Save Settings
        </button>
      </form>
    </div>
  );
}
