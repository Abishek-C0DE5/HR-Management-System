import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { getServerSession } from '@/lib/auth/session';

async function HomeRedirect() {
  const session = await getServerSession();
  if (session) {
    redirect('/dashboard');
  }
  redirect('/login');
  return null;
}

export default function HomePage() {
  return (
    <Suspense fallback={null}>
      <HomeRedirect />
    </Suspense>
  );
}
