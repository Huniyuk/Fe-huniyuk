import { useMutation, useQueryClient } from '@tanstack/react-query';
import { authApi } from '@/features/auth/api/auth.api';
import { authKeys } from '@/features/auth/api/auth.keys';
import { useAuthStore } from '@/shared/stores/auth.store';
import type { AuthResult, LoginPayload, RegisterPayload } from '@/features/auth/types/auth.type';

/** Simpan sesi & segarkan data user (SOP 5: invalidate setelah mutasi). */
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
    // Setelah sesi tersimpan, <GuestOnly> otomatis mengarahkan ke dashboard sesuai role.
    onSuccess: storeSession,
  });
}

/** Bila backend langsung memberi token, user otomatis masuk; kalau tidak, `token` bernilai null. */
export function useRegister() {
  const storeSession = useStoreSession();
  return useMutation({
    mutationFn: (payload: RegisterPayload) => authApi.register(payload),
    onSuccess: storeSession,
  });
}

/** Token & cache selalu dibersihkan walau request logout gagal. */
export function useLogout() {
  const queryClient = useQueryClient();
  const clear = useAuthStore((s) => s.clear);
  return useMutation({
    mutationFn: () => authApi.logout(),
    onSettled: () => {
      clear();
      queryClient.clear();
    },
  });
}
