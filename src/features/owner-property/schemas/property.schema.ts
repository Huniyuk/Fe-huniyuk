import { z } from 'zod';

export const KOS_TYPES = ['Campur', 'Putra', 'Putri'] as const;

export const DESC_MIN = 30;
export const DESC_MAX = 1000;

const digits = (label: string, min: number, max: number) =>
  z
    .string()
    .trim()
    .min(1, `${label} wajib diisi.`)
    .regex(/^\d+$/, `${label} harus berupa angka.`)
    .refine((v) => Number(v) >= min && Number(v) <= max, `${label} harus antara ${min.toLocaleString('id-ID')} - ${max.toLocaleString('id-ID')}.`);

const optionalDigits = (label: string) =>
  z
    .string()
    .trim()
    .refine((v) => v === '' || /^\d+$/.test(v), `${label} harus berupa angka.`);

export const propertySchema = z.object({
  nama_kost: z.string().trim().min(3, 'Nama properti minimal 3 karakter.').max(100, 'Nama properti maksimal 100 karakter.'),
  jumlah_kamar: digits('Total unit kamar', 1, 500),
  tipe: z.enum(KOS_TYPES, { message: 'Pilih jenis / tipe kos.' }),
  alamat: z.string().trim().min(10, 'Alamat minimal 10 karakter.').max(200, 'Alamat maksimal 200 karakter.'),
  kota: z.string().trim().min(2, 'Kota / kabupaten wajib diisi.'),
  provinsi: z.string().trim().min(2, 'Provinsi wajib diisi.'),
  kode_pos: z.string().trim().regex(/^\d{5}$/, 'Kode pos harus 5 digit angka.'),
  koordinat: z
    .string()
    .trim()
    .refine((v) => v === '' || /^-?\d{1,2}(\.\d+)?,\s*-?\d{1,3}(\.\d+)?$/.test(v), 'Format koordinat: -6.230752, 106.806691'),
  harga: digits('Tarif sewa per bulan', 100000, 100000000),
  kapasitas_per_kamar: digits('Kapasitas per kamar', 1, 10),
  biaya_listrik_air: optionalDigits('Biaya listrik & air'),
  nama_fasilitas: z.string().trim().max(100, 'Fasilitas maksimal 100 karakter.'),
  deskripsi: z.string().trim().min(DESC_MIN, `Deskripsi minimal ${DESC_MIN} karakter.`).max(DESC_MAX, `Deskripsi maksimal ${DESC_MAX} karakter.`),
  foto_kost: z
    .string()
    .trim()
    .refine((v) => v === '' || /^https?:\/\/\S+$/i.test(v), 'Masukkan URL foto yang valid (diawali http/https).'),
  foto_file: z.custom<File | null>((v) => v === null || v instanceof File).optional(),
  dokumen_sertifikat: z.custom<File | null>((v) => v === null || v instanceof File).optional(),
  dokumen_pbb: z.custom<File | null>((v) => v === null || v instanceof File).optional(),
  dokumen_ktp: z.custom<File | null>((v) => v === null || v instanceof File).optional(),
  setuju: z.boolean().refine((v) => v, 'Anda perlu menyetujui syarat & ketentuan kemitraan.'),
});

export type PropertyFormValues = z.infer<typeof propertySchema>;

export const PROPERTY_DEFAULTS: PropertyFormValues = {
  nama_kost: '',
  jumlah_kamar: '',
  tipe: 'Campur',
  alamat: '',
  kota: '',
  provinsi: '',
  kode_pos: '',
  koordinat: '',
  harga: '',
  kapasitas_per_kamar: '1',
  biaya_listrik_air: '',
  nama_fasilitas: '',
  deskripsi: '',
  foto_kost: '',
  foto_file: null,
  dokumen_sertifikat: null,
  dokumen_pbb: null,
  dokumen_ktp: null,
  setuju: false,
};
