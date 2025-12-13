"use client";

import { SidebarProvider } from "@/components/global/app-sidebar/sidebar";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { NuqsAdapter } from 'nuqs/adapters/next/app'


export default function Providers({ children }: { children: React.ReactNode }) {
  const queryClient = new QueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <SidebarProvider>
        <NuqsAdapter>
          {children}
        </NuqsAdapter>
      </SidebarProvider>
    </QueryClientProvider>
  );
}
