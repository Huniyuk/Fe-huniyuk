import { useMutation, useQueryClient } from '@tanstack/react-query';
import { authApi } from '@/features/auth/api/auth.api';
import { authKeys } from '@/features/auth/api/auth.keys';
import { useAuthStore } from '@/shared/stores/auth.store';
import type { AuthResult, LoginPayload, RegisterPayload } from '@/features/auth/types/auth.type';

function useStoreSession() {
  const queryClient = useQueryClient();
  const setSession = useAuthStore((s) => s.setSession);
  return ({ token, user }: AuthResult) => {
    if (!token) return;
    setSession(token, user);
    void queryClient.invalidateQueries({ queryKey: authKeys.me() });
  };
}

export function useLogin() {
  const storeSession = useStoreSession();
  return useMutation({
    mutationFn: async (payload: LoginPayload) => {
      const result = await authApi.login(payload);
      if (!result.token) {
        throw new Error('Server tidak mengirim token login. Cek format respons POST /api/auth/login.');
      }
      return result;
    },
    onSuccess: storeSession,
  });
}

export function useGoogleRedirect() {
  return useMutation({
    mutationFn: authApi.googleRedirectUrl,
    onSuccess: (url) => window.location.assign(url),
  });
}

export function useGoogleExchange() {
  const storeSession = useStoreSession();
  return useMutation({
    mutationFn: async (code: string) => {
      const result = await authApi.googleExchange(code);
      if (!result.token) throw new Error('Server tidak mengirim token login Google.');
      return result;
    },
    onSuccess: storeSession,
  });
}

export function useRegister() {
  const storeSession = useStoreSession();
  return useMutation({
    mutationFn: (payload: RegisterPayload) => authApi.register(payload),
    onSuccess: storeSession,
  });
}

export function useLogout() {
  const queryClient = useQueryClient();
  const logout = useAuthStore((s) => s.logout);
  return useMutation({
    mutationFn: () => authApi.logout(),
    onSettled: () => {
      logout();
      queryClient.clear();
    },
  });
}
