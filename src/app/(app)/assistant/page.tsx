'use client';

import { useState } from 'react';
import { Bot, Copy, Plus, Send, Sparkles, FileText } from 'lucide-react';
import { toast } from 'sonner';
import type { ChatMessage } from '@/types/hrms';

const SUGGESTED_QUESTIONS = [
  'What is the company annual leave policy?',
  'What are the standard working hours?',
  'What is the work-from-home policy?',
  'What is the reimbursement procedure?',
];

export default function AIAssistantPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  async function sendQuestion(questionText?: string) {
    const q = (questionText ?? input).trim();
    if (!q || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: q,
      created_at: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!questionText) setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: q }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'AI Assistant error');
        return;
      }

      const assistantMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        content: data.answer,
        sources: data.sources ?? [],
        created_at: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch {
      toast.error('Network error communicating with AI Assistant');
    } finally {
      setLoading(false);
    }
  }

  function handleCopy(text: string) {
    navigator.clipboard.writeText(text);
    toast.success('Response copied');
  }

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] max-w-4xl mx-auto">
      <div className="flex items-center justify-between pb-4 border-b border-[#E5E7EB] dark:border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-lg bg-[#2563EB]/10 text-[#2563EB] flex items-center justify-center">
            <Bot className="h-4 w-4" />
          </div>
          <div>
            <h1 className="text-base font-semibold text-[#111827] dark:text-white">
              Cubix AI Company Assistant
            </h1>
            <p className="text-xs text-[#64748B]">
              Grounded in authorized Cubix Tech Nepal policies & documents
            </p>
          </div>
        </div>
        <button
          onClick={() => setMessages([])}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-[#E5E7EB] dark:border-slate-800 hover:bg-white dark:hover:bg-slate-950"
        >
          <Plus className="h-3.5 w-3.5" />
          New Conversation
        </button>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto py-6 space-y-5">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center px-4">
            <div className="h-12 w-12 rounded-2xl bg-[#2563EB]/10 text-[#2563EB] flex items-center justify-center mb-4">
              <Sparkles className="h-6 w-6" />
            </div>
            <h2 className="text-lg font-semibold text-[#111827] dark:text-white">
              How can I help you today?
            </h2>
            <p className="text-sm text-[#64748B] max-w-md mt-1">
              Ask about company policies, leave entitlements, working hours, or onboarding.
            </p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full max-w-xl">
              {SUGGESTED_QUESTIONS.map((q) => (
                <button
                  key={q}
                  onClick={() => sendQuestion(q)}
                  className="p-3 text-left text-xs font-medium rounded-xl bg-white dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 hover:border-[#2563EB] text-[#111827] dark:text-slate-200 transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-xl px-4 py-3 text-sm ${
                  msg.role === 'user'
                    ? 'bg-[#2563EB] text-white'
                    : 'bg-white dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 text-[#111827] dark:text-slate-100'
                }`}
              >
                <div className="whitespace-pre-wrap leading-relaxed">{msg.content}</div>

                {msg.role === 'assistant' && (
                  <div className="mt-3 pt-2.5 border-t border-[#E5E7EB] dark:border-slate-800 flex items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {msg.sources?.map((src, idx) => (
                        <span
                          key={idx}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] bg-[#F8FAFC] dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 text-[#64748B]"
                        >
                          <FileText className="h-3 w-3" />
                          {src.document_title}
                          {src.page_number ? ` (p.${src.page_number})` : ''}
                        </span>
                      ))}
                    </div>
                    <button
                      onClick={() => handleCopy(msg.content)}
                      className="text-[#64748B] hover:text-[#111827] shrink-0"
                      title="Copy response"
                    >
                      <Copy className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-white dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 rounded-xl px-4 py-3 text-xs text-[#64748B]">
              Searching knowledge base & generating grounded answer...
            </div>
          </div>
        )}
      </div>

      {/* Fixed Bottom Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendQuestion();
        }}
        className="pt-3 border-t border-[#E5E7EB] dark:border-slate-800 flex gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask a question about Cubix Tech Nepal policies..."
          className="flex-1 px-4 py-2.5 text-sm bg-white dark:bg-slate-950 border border-[#E5E7EB] dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="px-4 py-2.5 rounded-xl bg-[#2563EB] text-white hover:bg-[#1D4ED8] disabled:opacity-50 inline-flex items-center gap-1.5 text-sm font-medium"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}
