"use client";

import { SidebarProvider } from "@/components/global/app-sidebar/sidebar";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { NuqsAdapter } from 'nuqs/adapters/next/app';
import { ErrorBoundary } from "@/components/shared/error-boundary";

export default function Providers({ children }: { children: React.ReactNode }) {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: 2,
        retryDelay: 1000,
        refetchOnWindowFocus: false,
      },
    },
  });

  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <SidebarProvider>
          <NuqsAdapter>
            {children}
          </NuqsAdapter>
        </SidebarProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}
