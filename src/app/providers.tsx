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
              toast:
                'w-[409px] max-w-[calc(100vw-2rem)] items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 font-sans shadow-[0_10px_25px_-5px_rgba(15,23,42,0.12)]',
              title: 'text-[13px] font-bold text-slate-800',
              description: 'text-xs text-slate-500',
              closeButton:
                '!static !order-last !ml-auto !transform-none !border-0 !bg-transparent !text-slate-400 hover:!text-slate-600',
              success:
                '!border-teal-500 [&_[data-icon]]:flex [&_[data-icon]]:size-8 [&_[data-icon]]:shrink-0 [&_[data-icon]]:items-center [&_[data-icon]]:justify-center [&_[data-icon]]:rounded-full [&_[data-icon]]:bg-teal-100 [&_[data-icon]]:text-teal-600',
              warning:
                '!border-amber-500 [&_[data-icon]]:flex [&_[data-icon]]:size-8 [&_[data-icon]]:shrink-0 [&_[data-icon]]:items-center [&_[data-icon]]:justify-center [&_[data-icon]]:rounded-full [&_[data-icon]]:bg-amber-100 [&_[data-icon]]:text-amber-600',
              error:
                '!border-red-500 [&_[data-icon]]:flex [&_[data-icon]]:size-8 [&_[data-icon]]:shrink-0 [&_[data-icon]]:items-center [&_[data-icon]]:justify-center [&_[data-icon]]:rounded-full [&_[data-icon]]:bg-red-100 [&_[data-icon]]:text-red-600',
              info:
                '!border-sky-400 [&_[data-icon]]:flex [&_[data-icon]]:size-8 [&_[data-icon]]:shrink-0 [&_[data-icon]]:items-center [&_[data-icon]]:justify-center [&_[data-icon]]:rounded-full [&_[data-icon]]:bg-blue-100 [&_[data-icon]]:text-blue-600',
            },
          }}
        />
      </BrowserRouter>
    </QueryClientProvider>
  );
}
