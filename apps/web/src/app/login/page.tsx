import type { Metadata } from 'next';
import { Icons } from '@/lib/icons';
import { LoginForm } from '@/components/auth/login-form';

export const metadata: Metadata = {
  title: 'Sign in · Job Hunt Tracker',
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;

  return (
    <div className="bg-background flex min-h-screen flex-col items-center justify-center px-6 py-12">
      <h1 className="sr-only">Sign in</h1>
      <div className="mb-8 flex items-center gap-2">
        <Icons.BriefcaseBusiness className="text-primary size-5" />
        <span className="text-sm font-semibold tracking-tight">Job Hunt Tracker</span>
      </div>
      <LoginForm next={next} />
    </div>
  );
}
