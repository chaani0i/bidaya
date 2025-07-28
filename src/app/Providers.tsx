'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactNode, useEffect, useState } from 'react';
import { ThemeProvider } from '@/context/ThemeContext';
import { SidebarProvider } from '@/context/SidebarContext';
import AuthContext from '@/auth/context';
import { Toaster } from 'react-hot-toast';
import { useRouter, usePathname } from 'next/navigation';
import { getProfile } from '@/api/services/auth';
import Loader from '@/components/common/Loader';
import { SignUpProvider } from './SignUpContext';

export default function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());
  const [user, setUser] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  const router = useRouter();
  const pathname = usePathname();

  const allowedRoutes = ['/signin', "/signup", "/onboarding", "/framework", "add-framework"];

  useEffect(() => {
    const token = localStorage.getItem('authToken');

    const handleAuth = async () => {
      if (!token) {
        if (!allowedRoutes.includes(pathname)) {
          router.push('/signin');
        }
        setIsLoading(false);
        return;
      }

      try {
        const result = await getProfile();
        const profile = result?.data?.data;
        setUser(profile);
        console.log(profile)

        if (profile?.attributes?.isOnboarding === false && !profile?.attributes?.isMember && pathname !== "/onboarding") {
          router.push('/framework');
        }

      } catch {
        localStorage.removeItem('authToken');
        if (!allowedRoutes.includes(pathname)) {
          router.push('/signin');
        }
      } finally {
        setIsLoading(false);
      }
    };

    handleAuth();
  }, [pathname, router]);


  if (isLoading) {
    return <Loader />;
  }

  if (!user && !allowedRoutes.includes(pathname)) {

    return null;
  }

  return (
    <ThemeProvider>
      <AuthContext.Provider value={{ user, setUser }}>
        <Toaster position="top-right" reverseOrder={false} />
        <SidebarProvider>
          <SignUpProvider>
            <QueryClientProvider client={queryClient}>
              {children}
            </QueryClientProvider>
          </SignUpProvider>
        </SidebarProvider>
      </AuthContext.Provider>
    </ThemeProvider>
  );
}