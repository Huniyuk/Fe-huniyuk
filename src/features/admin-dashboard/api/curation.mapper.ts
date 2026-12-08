import { resolveAssetUrl } from '@/shared/utils/asset-url';
import type { AdminKosApi } from '@/features/admin-dashboard/types/admin-api.type';
import type { CurationRowData, CurationStatus } from '@/features/admin-dashboard/types/admin-curation.type';

export const CURATION_STATUS: Record<CurationStatus, { label: string; pill: string; dot: string }> = {
  menunggu: { label: 'Menunggu Kurasi', pill: 'bg-aqua/50 text-on-aqua', dot: 'bg-brand' },
  terverifikasi: { label: 'Terverifikasi', pill: 'bg-mint-bright/60 text-on-mint', dot: 'bg-brand-green' },
  revisi: { label: 'Perlu Revisi', pill: 'bg-danger-soft text-danger-ink', dot: 'bg-danger' },
  ditolak: { label: 'Ditolak', pill: 'bg-surface-high text-body', dot: 'bg-muted' },
};

const STATUS_MAP: Record<string, CurationStatus> = {
  terverifikasi: 'terverifikasi',
  disetujui: 'terverifikasi',
  perlu_revisi: 'revisi',
  revisi: 'revisi',
  ditolak: 'ditolak',
};

export const curationStatusOf = (raw: string | null) => STATUS_MAP[(raw ?? '').toLowerCase()] ?? 'menunggu';

export const priceOf = (h: AdminKosApi['harga']): number | null => {
  if (h && typeof h === 'object') return h.sewa_per_bulan ?? null;
  const n = Number(h);
  return Number.isFinite(n) && n > 0 ? n : null;
};

const cityOf = (alamat: string | null) => {
  const parts = (alamat ?? '').split(',').map((p) => p.trim()).filter(Boolean);
  return parts.at(-1) ?? '';
};

const typeOf = (k: AdminKosApi) => {
  const t = (k.kategori?.nama_kategori ?? '').trim();
  return t ? t.charAt(0).toUpperCase() + t.slice(1).toLowerCase() : 'Umum';
};

export function toCurationRows(list: AdminKosApi[]): CurationRowData[] {
  const perOwner = new Map<string, number>();
  list.forEach((k) => {
    const o = k.owner?.nama ?? '';
    perOwner.set(o, (perOwner.get(o) ?? 0) + 1);
  });

  return list.map((k) => {
    const facilities = Array.isArray(k.fasilitas?.nama_fasilitas) ? k.fasilitas.nama_fasilitas : [];
    const price = priceOf(k.harga);
    const owner = k.owner?.nama?.trim() || 'Pemilik tidak diketahui';
    const total = perOwner.get(k.owner?.nama ?? '') ?? 1;
    const checks = [
      { label: k.foto_kost ? 'Foto Kos Tersedia' : 'Foto Kos Belum Ada', ok: Boolean(k.foto_kost) },
      { label: k.alamat?.trim() ? 'Alamat Lengkap' : 'Alamat Kosong', ok: Boolean(k.alamat?.trim()) },
      { label: facilities.length ? `${facilities.length} Fasilitas` : 'Fasilitas Kosong', ok: facilities.length > 0 },
      { label: price ? 'Harga Sewa' : 'Harga Belum Diisi', ok: Boolean(price) },
      { label: k.deskripsi?.trim() ? 'Deskripsi' : 'Deskripsi Kosong', ok: Boolean(k.deskripsi?.trim()) },
    ];
    const name = k.nama_kost?.trim() || 'Kos Tanpa Nama';
    return {
      id: k.id,
      name,
      photo: resolveAssetUrl(k.foto_kost) ?? null,
      type: typeOf(k),
      rooms: k.jumlah_kamar ?? 0,
      address: k.alamat?.trim() || 'Alamat belum diisi',
      city: cityOf(k.alamat),
      owner,
      ownerNote: total > 1 ? `Mitra Aktif • ${total} Listing Terdaftar` : 'Mitra Baru • 1 Properti Diajukan',
      checks,
      complete: checks.every((c) => c.ok),
      status: curationStatusOf(k.status_verifikasi),
      note: k.catatan_admin,
      price,
      description: k.deskripsi?.trim() ?? '',
      facilities,
      searchText: `${name} ${k.alamat ?? ''} ${owner}`.toLowerCase(),
    };
  });
}

const csvCell = (v: string | number | null) => `"${String(v ?? '').replace(/"/g, '""')}"`;

export function curationCsv(rows: CurationRowData[]): string {
  const head = ['ID', 'Nama Kos', 'Tipe', 'Jumlah Kamar', 'Alamat', 'Pemilik', 'Harga/Bulan', 'Status', 'Kelengkapan', 'Catatan Admin'];
  const body = rows.map((r) =>
    [r.id, r.name, r.type, r.rooms, r.address, r.owner, r.price, CURATION_STATUS[r.status].label, r.complete ? 'Lengkap' : 'Belum lengkap', r.note].map(csvCell).join(','),
  );
  return [head.map(csvCell).join(','), ...body].join('\r\n');
}
