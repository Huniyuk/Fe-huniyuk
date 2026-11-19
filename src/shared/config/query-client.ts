import { QueryCache, QueryClient } from '@tanstack/react-query';
import { getErrorStatus, notifyApiError } from '@/shared/utils/error-handler';

export const queryClient = new QueryClient({
  // Error query (GET) ditampilkan global sebagai toast; error mutasi ditangani di form.
  queryCache: new QueryCache({
    onError: (error) => notifyApiError(error),
  }),
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      refetchOnWindowFocus: false,
      // Jangan ulangi request untuk error 4xx.
      retry: (failureCount, error) => {
        const status = getErrorStatus(error);
        return (status === 0 || status >= 500) && failureCount < 2;
      },
    },
  },
});
