import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { Role } from '@/shared/types/role.type';

export interface SessionUser {
  id: number | string;
  name: string;
  email: string;
  role: Role | null;
  avatarUrl: string | null;
  phone?: string | null;
  businessName?: string | null;
  bankName?: string | null;
  accountNumber?: string | null;
  accountHolder?: string | null;
  createdAt?: string | null;
}

const definedOnly = <T extends object>(obj: T): Partial<T> =>
  Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== undefined)) as Partial<T>;

interface AuthState {
  token: string | null;
  user: SessionUser | null;
  endedByLogout: boolean;
  setSession: (token: string, user: SessionUser | null) => void;
  setUser: (user: SessionUser) => void;
  clear: () => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      endedByLogout: false,
      setSession: (token, user) => set({ token, user, endedByLogout: false }),
      setUser: (user) => set((state) => ({ user: state.user?.id === user.id ? { ...state.user, ...definedOnly(user) } : user })),
      clear: () => set({ token: null, user: null }),
      logout: () => set({ token: null, user: null, endedByLogout: true }),
    }),
    {
      name: 'huniyuk-auth',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ token: state.token, user: state.user }),
    },
  ),
);
