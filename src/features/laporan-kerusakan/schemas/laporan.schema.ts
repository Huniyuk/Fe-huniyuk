import { z } from 'zod';
import type { KategoriKerusakan, KategoriOption } from '@/features/laporan-kerusakan/types/laporan.type';

export const KATEGORI_OPTIONS: KategoriOption[] = [
  { value: 'ac_pendingin', label: 'AC & Pendingin', hint: 'Bocor, tdk dingin, remote', icon: 'material-symbols:mode-fan-outline' },
  { value: 'kelistrikan_lampu', label: 'Kelistrikan & Lampu', hint: 'Stopkontak, lampu putus', icon: 'material-symbols:bolt-outline' },
  { value: 'pipa_kamar_mandi', label: 'Pipa & Kamar Mandi', hint: 'Kran bocor, shower, kloset', icon: 'material-symbols:shower-outline' },
  { value: 'mebel_furnitur', label: 'Kasur & Furnitur', hint: 'Lemari rusak, meja goyang', icon: 'material-symbols:bed-outline' },
  { value: 'pintu_kunci', label: 'Pintu & Kunci', hint: 'Smart lock, slot macet', icon: 'material-symbols:door-front-outline' },
  { value: 'dinding_plafon', label: 'Dinding & Plafon', hint: 'Retak, rembes, cat mengelupas', icon: 'material-symbols:roofing-outline' },
  { value: 'kebersihan_area', label: 'Kebersihan Area', hint: 'Sampah, saluran mampet', icon: 'material-symbols:cleaning-services-outline' },
  { value: 'lainnya', label: 'Lainnya', hint: 'Kendala di luar kategori', icon: 'material-symbols:more-horiz' },
];

export const MAX_IMAGES = 3;
export const MAX_VIDEOS = 1;
export const MAX_FILE_MB = 10;
export const IMAGE_TYPES = ['image/jpeg', 'image/png'];
export const VIDEO_TYPES = ['video/mp4', 'video/quicktime'];
export const DESC_MIN = 20;
export const DESC_MAX = 500;

const KATEGORI_VALUES = KATEGORI_OPTIONS.map((k) => k.value) as [KategoriKerusakan, ...KategoriKerusakan[]];

export const laporanSchema = z.object({
  kost_id: z.string().min(1, 'Pilih kos tempat Anda tinggal.'),
  kamar_nomor: z.string().trim().max(100, 'Nomor kamar maksimal 100 karakter.'),
  kategori: z.enum(KATEGORI_VALUES, { message: 'Pilih kategori fasilitas yang rusak.' }),
  judul: z.string().trim().min(1, 'Judul / pokok masalah wajib diisi.').max(255, 'Judul maksimal 255 karakter.'),
  deskripsi: z
    .string()
    .trim()
    .min(DESC_MIN, `Deskripsi minimal ${DESC_MIN} karakter.`)
    .max(DESC_MAX, `Deskripsi maksimal ${DESC_MAX} karakter.`),
});

export type LaporanFormValues = z.infer<typeof laporanSchema>;

export function validateEvidence(current: File[], incoming: File[]): { accepted: File[]; errors: string[] } {
  const errors: string[] = [];
  const accepted: File[] = [];
  let images = current.filter((f) => IMAGE_TYPES.includes(f.type)).length;
  let videos = current.filter((f) => VIDEO_TYPES.includes(f.type)).length;
  for (const file of incoming) {
    const isImage = IMAGE_TYPES.includes(file.type);
    const isVideo = VIDEO_TYPES.includes(file.type);
    if (!isImage && !isVideo) {
      errors.push(`${file.name}: format harus JPG, PNG, MP4, atau MOV.`);
    } else if (file.size > MAX_FILE_MB * 1024 * 1024) {
      errors.push(`${file.name}: ukuran melebihi ${MAX_FILE_MB}MB.`);
    } else if (isImage && images >= MAX_IMAGES) {
      errors.push(`Maksimal ${MAX_IMAGES} foto.`);
    } else if (isVideo && videos >= MAX_VIDEOS) {
      errors.push(`Maksimal ${MAX_VIDEOS} video.`);
    } else {
      accepted.push(file);
      if (isImage) images++;
      else videos++;
    }
  }
  return { accepted, errors: [...new Set(errors)] };
}
