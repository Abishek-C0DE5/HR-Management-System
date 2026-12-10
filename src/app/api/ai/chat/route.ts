import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getServerSession } from '@/lib/auth/session';
import { hasPermission } from '@/lib/rbac';
import { answerCompanyQuestion } from '@/lib/ai/rag';

const chatSchema = z.object({
  question: z.string().min(2).max(2000),
});

export async function POST(request: Request) {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  if (!hasPermission(session.permissions, 'knowledge.chat')) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  try {
    const body = await request.json();
    const parsed = chatSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid question' }, { status: 400 });
    }

    const result = await answerCompanyQuestion(parsed.data.question, session);
    return NextResponse.json(result);
  } catch (err) {
    console.error('AI chat error:', err);
    return NextResponse.json(
      { error: 'Failed to process your question. Please try again.' },
      { status: 500 }
    );
  }
}
