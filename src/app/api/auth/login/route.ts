import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createSupabaseServerClient, isSupabaseConfigured } from '@/lib/supabase/server';
import { DEMO_USERS } from '@/lib/auth/session';
import type { RoleSlug } from '@/types/hrms';

const loginSchema = z.object({
  email: z.string().email().optional(),
  password: z.string().min(6).optional(),
  demoRole: z
    .enum([
      'super_admin',
      'hr_admin',
      'hr_manager',
      'department_manager',
      'employee',
      'finance_manager',
      'recruitment_manager',
    ])
    .optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = loginSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Invalid login payload', details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    if (!isSupabaseConfigured()) {
      const role: RoleSlug = parsed.data.demoRole ?? 'super_admin';
      if (!DEMO_USERS[role]) {
        return NextResponse.json({ error: 'Invalid role' }, { status: 400 });
      }
      const response = NextResponse.json({
        success: true,
        mode: 'development',
        user: DEMO_USERS[role],
      });
      response.cookies.set('cubix_demo_role', role, {
        httpOnly: true,
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60 * 24 * 7,
      });
      return response;
    }

    if (!parsed.data.email || !parsed.data.password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      );
    }

    const supabase = await createSupabaseServerClient();
    if (!supabase) {
      return NextResponse.json({ error: 'Auth service unavailable' }, { status: 500 });
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email: parsed.data.email,
      password: parsed.data.password,
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 401 });
    }

    return NextResponse.json({ success: true, user: data.user });
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
