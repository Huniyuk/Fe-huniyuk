import { env } from '@/shared/config/env';

type Bag = Record<string, unknown>;

const isBag = (v: unknown): v is Bag => typeof v === 'object' && v !== null && !Array.isArray(v);

/**
 * Ambil nilai pertama dari beberapa alias nama field, di user langsung atau objek turunannya
 * (`profile`, `detail`, dll). `undefined` = tidak ada di respons; `null` = ada tapi kosong.
 */
export function pickField(raw: Bag, aliases: readonly string[]): string | null | undefined {
  const sources = [raw, ...['profile', 'detail', 'details', 'user_detail', 'penghuni', 'owner'].map((k) => raw[k]).filter(isBag)];
  for (const src of sources) {
    for (const key of aliases) {
      if (!(key in src)) continue;
      const v = src[key];
      if (v === null || v === '') return null;
      if (typeof v === 'string' || typeof v === 'number') return String(v);
    }
  }
  return undefined;
}

export const FIELD_ALIASES = {
  avatar: ['avatar_url', 'avatar', 'photo_url', 'photo', 'foto_url', 'foto', 'foto_profil', 'profile_photo_url', 'profile_photo', 'profile_picture', 'image'],
  phone: ['phone', 'no_hp', 'phone_number', 'nomor_hp', 'no_telp', 'telepon', 'whatsapp', 'no_wa'],
  businessName: ['business_name', 'nama_usaha', 'brand_name', 'nama_kos'],
  bankName: ['bank_name', 'nama_bank', 'bank'],
  accountNumber: ['account_number', 'no_rekening', 'nomor_rekening', 'bank_account_number'],
  accountHolder: ['account_holder', 'atas_nama', 'nama_rekening', 'bank_account_name'],
} as const;

const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '0.0.0.0']);

/**
 * URL foto dari Laravel bisa berupa path relatif (`avatars/x.png`) atau URL penuh dengan APP_URL
 * `localhost` yang tidak bisa dibuka dari perangkat lain di LAN → diarahkan ke host API.
 */
export function resolveAssetUrl(path: string | null | undefined): string | null | undefined {
  if (path === undefined || path === null) return path;
  if (/^(data:|blob:)/.test(path)) return path;
  const apiOrigin = new URL(env.apiBaseUrl).origin;
  if (/^https?:\/\//.test(path)) {
    const url = new URL(path);
    return LOCAL_HOSTS.has(url.hostname) && !LOCAL_HOSTS.has(new URL(apiOrigin).hostname) ? `${apiOrigin}${url.pathname}${url.search}` : path;
  }
  const clean = path.replace(/^\/+/, '');
  return `${apiOrigin}/${clean.startsWith('storage/') ? clean : `storage/${clean}`}`;
}
