import { env } from '@/shared/config/env';

const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '0.0.0.0']);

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
