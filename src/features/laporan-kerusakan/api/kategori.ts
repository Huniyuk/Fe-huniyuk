import { KATEGORI_OPTIONS } from '@/features/laporan-kerusakan/schemas/laporan.schema';
import type { LaporanApi } from '@/features/laporan-kerusakan/types/laporan.type';

const DEFAULT_ICON = 'material-symbols:build-circle-outline';

export function kategoriValues(raw: LaporanApi['kategori'] | null | undefined): string[] {
  if (Array.isArray(raw)) return raw.filter(Boolean);
  return typeof raw === 'string' && raw ? [raw] : [];
}

const labelOf = (v: string) => KATEGORI_OPTIONS.find((k) => k.value === v)?.label ?? v.replace(/_/g, ' ');

export function kategoriMeta(raw: LaporanApi['kategori'] | null | undefined) {
  const values = kategoriValues(raw);
  const first = values[0] ?? 'lainnya';
  return {
    value: first,
    values,
    label: values.length ? values.map(labelOf).join(', ') : 'Lainnya',
    icon: KATEGORI_OPTIONS.find((k) => k.value === first)?.icon ?? DEFAULT_ICON,
  };
}
