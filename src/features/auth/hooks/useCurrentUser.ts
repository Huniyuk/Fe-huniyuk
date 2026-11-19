import { useQuery } from '@tanstack/react-query';
import { authApi } from '@/features/auth/api/auth.api';
import { authKeys } from '@/features/auth/api/auth.keys';
import { useAuthStore } from '@/shared/stores/auth.store';

/** Data user login dari GET /auth/me; hanya jalan bila ada token. Hasilnya disinkronkan ke store. */
export function useCurrentUser() {
  const token = useAuthStore((s) => s.token);
  return useQuery({
    queryKey: authKeys.me(),
    queryFn: async () => {
      const user = await authApi.me();
      useAuthStore.getState().setUser(user);
      return user;
    },
    enabled: Boolean(token),
    staleTime: 5 * 60_000,
  });
}
