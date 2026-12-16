import { http } from '@/shared/config/axios';
import type { ApiResponse } from '@/shared/types/api-response.type';

export interface TenantStatusKamar {
  aktif: boolean;
  status_label: string;
  badge: string;
  kost_id: string | null;
  nama_kost: string | null;
  kamar_id: string | null;
  nama_kamar: string | null;
  nomor_kamar: string | null;
  lantai: string | null;
  tipe_kamar: string | null;
  ringkasan_lokasi: string | null;
}

export interface TenantSisaMasaSewa {
  tanggal_masuk: string;
  tanggal_keluar: string;
  periode: string;
  durasi_bulan: number;
  sisa_hari: number;
  total_hari: number;
  hari_terlewati: number;
  persentase_terlewati: number;
  sudah_berakhir: boolean;
}

export interface TenantTagihanRingkasan {
  ada_tagihan: boolean;
  id?: string;
  nomor_tagihan?: string | null;
  total_tagihan?: number;
  status?: string;
  jatuh_tempo?: string | null;
  sisa_hari_jatuh_tempo?: number | null;
  catatan?: string | null;
}

export interface TenantDashboardSummary {
  status_kamar: TenantStatusKamar;
  sisa_masa_sewa: TenantSisaMasaSewa | null;
  tagihan_bulan_ini: TenantTagihanRingkasan;
}

export const tenantDashboardKeys = {
  all: ['tenant-dashboard'] as const,
  summary: () => [...tenantDashboardKeys.all, 'summary'] as const,
};

export const tenantDashboardApi = {
  async summary(): Promise<TenantDashboardSummary> {
    const { data } = await http.get<ApiResponse<TenantDashboardSummary>>('/tenant/dashboard');
    return data.data;
  },
};
