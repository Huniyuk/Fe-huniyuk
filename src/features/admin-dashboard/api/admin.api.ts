import { http } from '@/shared/config/axios';
import type { ApiResponse } from '@/shared/types/api-response.type';
import type {
  AdminDashboardSummaryApi,
  AdminKosApi,
  AdminKosDetailApi,
  AdminTransactionApi,
  AdminUserApi,
  AdminUserStatsApi,
} from '@/features/admin-dashboard/types/admin-api.type';

export type VerifikasiStatus = 'terverifikasi' | 'perlu_revisi' | 'ditolak';

export interface UserCounts {
  total: number;
  penghuni: number;
  owner: number;
  admin: number;
}

interface Paginated<T> {
  data?: T[] | null;
  meta?: { total?: number };
}

export const adminApi = {
  async kos(): Promise<AdminKosApi[]> {
    const { data } = await http.get<ApiResponse<AdminKosApi[] | null>>('/admin/view-all-details');
    return Array.isArray(data.data) ? data.data : [];
  },

  async kosDetail(id: string): Promise<AdminKosDetailApi | null> {
    const { data } = await http.get<ApiResponse<AdminKosDetailApi | null>>(`/admin/view-kost-details/${encodeURIComponent(id)}`);
    return data.data ?? null;
  },

  async saveNote(kosId: string, catatan: string): Promise<void> {
    await http.patch('/admin/update-kost', { kost_id: kosId, catatan_admin: catatan });
  },

  async verifyKos(kos: AdminKosApi, status: VerifikasiStatus, catatan: string): Promise<void> {
    await http.patch('/admin/update-kost', {
      kost_id: kos.id,
      status_verifikasi: status,
      catatan_admin: catatan || undefined,
    });
  },

  async userCounts(): Promise<UserCounts> {
    const { data } = await http.get<ApiResponse<AdminUserStatsApi | null>>('/admin/users/stats');
    const s = data.data ?? {};
    const penghuni = s.penghuni_kos ?? 0;
    const owner = s.owner_kos ?? 0;
    const admin = s.admin ?? 0;
    return { total: s.total_pengguna ?? s.total_akun ?? penghuni + owner + admin, penghuni, owner, admin };
  },

  async dashboardSummary(): Promise<AdminDashboardSummaryApi> {
    const { data } = await http.get<ApiResponse<AdminDashboardSummaryApi | null>>('/admin/dashboard/summary');
    return data.data ?? {};
  },

  async searchUsers(search: string, perPage = 5): Promise<AdminUserApi[]> {
    const { data } = await http.get<Paginated<AdminUserApi>>('/admin/users', { params: { per_page: perPage, search: search || undefined } });
    return Array.isArray(data.data) ? data.data : [];
  },

  async transactions(): Promise<AdminTransactionApi[] | null> {
    try {
      const { data } = await http.get<ApiResponse<AdminTransactionApi[] | null> | Paginated<AdminTransactionApi>>('/admin/transactions');
      const list = Array.isArray(data?.data) ? data.data : null;
      return list && list.length > 0 ? list : null;
    } catch {
      return null;
    }
  },
};