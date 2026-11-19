import { useState } from 'react';
import { useAuthStore } from '@/shared/stores/auth.store';

/**
 * Simpan profil. Backend belum menyediakan endpoint profil, jadi untuk sementara
 * nama & email hanya diperbarui di sesi lokal (Zustand) lalu popup "Berhasil disimpan" tampil.
 * Ganti isi `save` dengan useMutation ke API ketika endpoint tersedia.
 */
export function useProfileSave() {
  const user = useAuthStore((s) => s.user);
  const setUser = useAuthStore((s) => s.setUser);
  const [saved, setSaved] = useState(false);

  const save = async (values: { name: string; email: string }) => {
    await new Promise((r) => setTimeout(r, 400));
    if (user) setUser({ ...user, name: values.name, email: values.email });
    setSaved(true);
  };

  return { saved, close: () => setSaved(false), save };
}
