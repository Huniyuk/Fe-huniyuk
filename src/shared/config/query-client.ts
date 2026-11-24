import { QueryCache, QueryClient } from '@tanstack/react-query';
import { getErrorStatus, notifyApiError } from '@/shared/utils/error-handler';

export const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (error, query) => {
      if (query.meta?.silent) return;
      notifyApiError(error);
    },
  }),
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      refetchOnWindowFocus: false,
      retry: (failureCount, error) => {
        const status = getErrorStatus(error);
        return (status === 0 || status >= 500) && failureCount < 2;
      },
    },
  },
});
