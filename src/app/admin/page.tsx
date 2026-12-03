'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminRootPage() {
  const router = useRouter();

  useEffect(() => {
    const isAuth = typeof window !== 'undefined' && localStorage.getItem('dkr_admin_auth') === 'true';
    if (isAuth) {
      router.replace('/admin/dashboard');
    } else {
      router.replace('/admin/login');
    }
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 text-white text-sm">
      <div className="animate-pulse flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-amber-500 animate-bounce" />
        <span>Verifying administrative authorization...</span>
      </div>
    </div>
  );
}
