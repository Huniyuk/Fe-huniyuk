import { useEffect, type ReactNode } from 'react';
import { BrowserRouter, useLocation } from 'react-router-dom';
import { QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'sonner';
import { GlobalLoadingOverlay } from '@/shared/components/feedback/GlobalLoadingOverlay';
import { queryClient } from '@/shared/config/query-client';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return undefined;
    }
    const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 300);
    return () => clearTimeout(t);
  }, [pathname, hash]);
  return null;
}

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <ScrollToTop />
        {children}
        <GlobalLoadingOverlay />
        <Toaster
          position="top-right"
          closeButton
          toastOptions={{
            classNames: {
              toast: 'w-[424px] max-w-[calc(100vw-2rem)] rounded-2xl border border-slate-200/90 bg-white font-sans shadow-lg',
              title: 'text-sm font-bold text-slate-900',
              description: 'text-xs text-slate-500',
              success: '[&_[data-icon]]:text-teal-600',
              warning: '[&_[data-icon]]:text-amber-500',
              error: '[&_[data-icon]]:text-red-600',
            },
          }}
        />
      </BrowserRouter>
    </QueryClientProvider>
  );
}
