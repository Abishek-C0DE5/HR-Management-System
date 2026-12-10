import { NextResponse } from 'next/server';
import { getServerSession } from '@/lib/auth/session';
import { hasPermission } from '@/lib/rbac';
import { DEMO_DOCUMENTS } from '@/lib/demo-store';
import type { KnowledgeDocument } from '@/types/hrms';

const devDocuments: KnowledgeDocument[] = [...DEMO_DOCUMENTS];

export async function GET() {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  if (!hasPermission(session.permissions, 'knowledge.manage')) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  return NextResponse.json({ documents: devDocuments });
}

export async function POST(request: Request) {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  if (!hasPermission(session.permissions, 'knowledge.manage')) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get('file') as File | null;
    const title = (formData.get('title') as string) || file?.name || 'Untitled Document';
    const category = (formData.get('category') as string) || 'Company Policies';
    const access =
      (formData.get('access_classification') as KnowledgeDocument['access_classification']) ||
      'internal';

    if (!file) {
      return NextResponse.json({ error: 'File is required' }, { status: 400 });
    }

    const ext = file.name.split('.').pop()?.toLowerCase();
    if (!ext || !['pdf', 'docx', 'txt'].includes(ext)) {
      return NextResponse.json(
        { error: 'Unsupported file type. Only PDF, DOCX, and TXT are allowed.' },
        { status: 400 }
      );
    }

    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json({ error: 'File size exceeds 10MB limit' }, { status: 400 });
    }

    const newDoc: KnowledgeDocument = {
      id: `doc-${Date.now()}`,
      title,
      file_name: file.name,
      file_type: ext as 'pdf' | 'docx' | 'txt',
      file_size: file.size,
      category,
      access_classification: access,
      version: 1,
      ingestion_status: 'completed',
      chunk_count: Math.max(1, Math.round(file.size / 1000)),
      created_at: new Date().toISOString(),
    };

    devDocuments.unshift(newDoc);
    return NextResponse.json({ document: newDoc }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Failed to upload document' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  if (!hasPermission(session.permissions, 'knowledge.manage')) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  const idx = devDocuments.findIndex((d) => d.id === id);
  if (idx === -1) {
    return NextResponse.json({ error: 'Document not found' }, { status: 404 });
  }
  devDocuments.splice(idx, 1);
  return NextResponse.json({ success: true });
}
