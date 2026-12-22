import { redirect } from 'next/navigation';

export default function RootPage() {
  // In demo mode there is no login step.
  redirect(process.env.DEMO_AUTH_BYPASS === 'true' && process.env.NODE_ENV !== 'production' ? '/rooms' : '/login');
}
