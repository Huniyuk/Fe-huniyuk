import { http } from '@/shared/config/axios';
import type { ApiResponse } from '@/shared/types/api-response.type';
import type { AdminKosApi, AdminUserApi } from '@/features/admin-dashboard/types/admin-api.type';

export type VerifikasiStatus = 'terverifikasi' | 'perlu_revisi' | 'ditolak';

interface Paginated<T> {
  data?: T[] | null;
  meta?: { total?: number };
}

async function countUsers(role?: string): Promise<number> {
  const { data } = await http.get<Paginated<AdminUserApi>>('/admin/users', { params: { per_page: 1, role } });
  return data.meta?.total ?? 0;
}

export const adminApi = {
  async kos(): Promise<AdminKosApi[]> {
    const { data } = await http.get<ApiResponse<AdminKosApi[] | null>>('/admin/view-all-details');
    return Array.isArray(data.data) ? data.data : [];
  },

  async verifyKos(kos: AdminKosApi, status: VerifikasiStatus, catatan: string): Promise<void> {
    await http.patch('/admin/update-kost', {
      kost_id: kos.id,
      nama_kost: kos.nama_kost ?? 'Kos',
      jumlah_kamar: kos.jumlah_kamar ?? 0,
      status_kamar: kos.status_kamar ?? 'tersedia',
      status_verifikasi: status,
      catatan_admin: catatan,
    });
  },

  async userCounts(): Promise<{ total: number; penghuni: number; owner: number; admin: number }> {
    const [total, penghuni, owner, admin] = await Promise.all([countUsers(), countUsers('penghuni_kos'), countUsers('owner_kos'), countUsers('admin')]);
    return { total, penghuni, owner, admin };
  },

  async searchUsers(search: string): Promise<AdminUserApi[]> {
    const { data } = await http.get<Paginated<AdminUserApi>>('/admin/users', { params: { per_page: 5, search } });
    return Array.isArray(data.data) ? data.data : [];
  },
};
