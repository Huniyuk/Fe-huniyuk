import { resolveAssetUrl } from '@/shared/utils/asset-url';

type Bag = Record<string, unknown>;

const isBag = (v: unknown): v is Bag => typeof v === 'object' && v !== null && !Array.isArray(v);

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

export { resolveAssetUrl };
