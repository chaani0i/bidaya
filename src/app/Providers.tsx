// app/providers.tsx
'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactNode, useEffect, useState } from 'react';
import { ThemeProvider } from '@/context/ThemeContext';
import { SidebarProvider } from '@/context/SidebarContext';
import AuthContext from '@/auth/context';
import { Toaster } from 'react-hot-toast';
import { useRouter } from "next/navigation";
import storage from '../auth/storage'
export default function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());
  const [user, setUser,] = useState("");
  const router = useRouter(); 
  console.log("userdaa",user);
  useEffect(() => {
    const token = storage.getToken();
    console.log("tokendata",token);
    if (!token) {
      router.push("/signin");  
    }
    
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
