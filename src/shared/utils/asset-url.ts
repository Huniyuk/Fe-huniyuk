import { env } from '@/shared/config/env';

const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '0.0.0.0']);

export function resolveAssetUrl(path: string | null | undefined): string | null | undefined {
  if (path === undefined || path === null) return path;
  if (/^(data:|blob:)/.test(path)) return path;
  const baseOrigin = typeof window !== 'undefined' ? window.location.origin : 'http://localhost';
  const apiOrigin = new URL(env.apiBaseUrl || '/', baseOrigin).origin;
  const assetOrigin = env.assetOrigin ?? apiOrigin;
  if (/^https?:\/\//.test(path)) {
    try {
      const url = new URL(path);
      const fromLocal = LOCAL_HOSTS.has(url.hostname) && (env.assetOrigin !== null || !LOCAL_HOSTS.has(new URL(apiOrigin).hostname));
      return fromLocal || url.origin === apiOrigin ? `${assetOrigin}${url.pathname}${url.search}` : path;
    } catch {
      return null;
    }
  }
  const clean = path.replace(/^\/+/, '');
  return `${assetOrigin}/${clean.startsWith('storage/') ? clean : `storage/${clean}`}`;
}
