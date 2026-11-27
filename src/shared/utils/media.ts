import { resolveAssetUrl } from '@/shared/utils/asset-url';
import type { MediaApi } from '@/shared/types/media.type';

const VIDEO_EXT = /\.(mp4|mov|avi|webm)(\?|$)/i;

const isVideo = (m: MediaApi) =>
  /video/i.test(m.tipe_media ?? '') || /video/i.test(m.file_type ?? '') || VIDEO_EXT.test(m.file_url ?? '');

export function mediaPhotos(media: MediaApi[] | null | undefined, fallback?: string | null): string[] {
  const list = Array.isArray(media) ? media : [];
  const urls = [...list]
    .filter((m) => m.file_url && !isVideo(m))
    .sort((a, b) => Number(Boolean(b.is_utama)) - Number(Boolean(a.is_utama)) || (a.urutan ?? 0) - (b.urutan ?? 0))
    .map((m) => resolveAssetUrl(m.file_url))
    .filter((u): u is string => Boolean(u));
  const extra = resolveAssetUrl(fallback ?? null);
  if (extra && !urls.includes(extra)) urls.push(extra);
  return urls;
}
