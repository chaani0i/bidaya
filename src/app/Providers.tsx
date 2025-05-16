// app/providers.tsx
'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactNode, useEffect, useState } from 'react';
import { ThemeProvider } from '@/context/ThemeContext';
import { SidebarProvider } from '@/context/SidebarContext';
import AuthContext from '@/auth/context';
import { Toaster } from 'react-hot-toast';
import { useRouter,usePathname } from "next/navigation";
import { getProfile } from "@/api/services/auth";
export default function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());
  const [user, setUser,] = useState("");
  const router = useRouter(); 
  const pathname = usePathname();
  const allowedRoutes = [
    "/",
    "/signin",
    
  ];
  useEffect(() => {
    const token = localStorage.getItem('authToken');

    if (!token) {
      router.push('/signin');
      return;
    }
    const fetchUser = async () => {
      await getProfile()
        .then((result) => {
          setUser(result?.data?.data);
           
        })
        .catch(() => {
          if (!allowedRoutes.includes(pathname)) {
            router.push("/signin");
            localStorage.removeItem("authToken");
          }
        });
    };
    fetchUser();

     
  }, []);
  return (
    <QueryClientProvider client={queryClient}>
          <ThemeProvider>
              <AuthContext.Provider value={{ user, setUser }}>
              <Toaster position="top-right" reverseOrder={false} />           
        <SidebarProvider>{children}</SidebarProvider>
              </AuthContext.Provider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
