'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase';
import { User } from '@supabase/supabase-js';
import { ScoutLogo } from './ScoutLogo';
import { LogOut } from 'lucide-react';

export function Nav() {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user);
      setLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push('/');
    router.refresh();
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-white/90 backdrop-blur-sm border-b border-gray-100">
      <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center flex-shrink-0">
          <ScoutLogo size={30} />
        </Link>

        {/* Nav links */}
        <nav className="flex items-center gap-0.5 flex-shrink-0">
          <Link
            href="/"
            className={`px-2.5 py-1.5 text-sm font-medium rounded-lg whitespace-nowrap transition-colors duration-150 ${
              pathname === '/'
                ? 'text-violet-600 bg-violet-50'
                : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            Discover
          </Link>

          <Link
            href="/about"
            className={`px-2.5 py-1.5 text-sm font-medium rounded-lg whitespace-nowrap transition-colors duration-150 ${
              pathname === '/about'
                ? 'text-violet-600 bg-violet-50'
                : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            About
          </Link>

          {!loading && (
            user ? (
              <>
                <Link
                  href="/profile"
                  className={`px-2.5 py-1.5 text-sm font-medium rounded-lg whitespace-nowrap transition-colors duration-150 ${
                    pathname === '/profile'
                      ? 'text-violet-600 bg-violet-50'
                      : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  Profile
                </Link>
                <button
                  onClick={handleSignOut}
                  title="Sign out"
                  className="ml-1 p-2 text-gray-400 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors duration-150"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </>
            ) : (
              <Link
                href="/auth"
                className="ml-1 px-3 py-1.5 text-sm font-medium text-white bg-violet-600 hover:bg-violet-700 rounded-lg whitespace-nowrap transition-colors duration-150"
              >
                Sign in
              </Link>
            )
          )}
        </nav>
      </div>
    </header>
  );
}
