import { useState, type ComponentProps, type ReactNode } from 'react';

interface SafeImageProps extends Omit<ComponentProps<'img'>, 'src'> {
  src?: string | null;
  fallback?: ReactNode;
}

function resolveImageUrl(url: string): string {
  const apiBase = import.meta.env.VITE_API_BASE_URL as string | undefined;

  try {
    const parsed = new URL(url, window.location.origin);
    if (parsed.origin === window.location.origin) return url;

    if (parsed.hostname.includes('ngrok') && apiBase) {
      const targetOrigin = new URL(apiBase, window.location.origin).origin;
      parsed.protocol = new URL(targetOrigin).protocol;
      parsed.host = new URL(targetOrigin).host;
    }

    if (parsed.hostname.includes('ngrok')) {
      parsed.searchParams.set('ngrok-skip-browser-warning', 'true');
    }

    return parsed.toString();
  } catch {
    return url;
  }
}

export function SafeImage({ src, fallback = null, alt = '', ...props }: SafeImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const cleaned = src?.trim() ?? '';

  if (!cleaned || failedSrc === cleaned) return <>{fallback}</>;

  const finalSrc = resolveImageUrl(cleaned);

  return (
    <img
      src={finalSrc}
      alt={alt}
      onError={() => {
        console.warn('[SafeImage] Gagal memuat gambar:', finalSrc);
        setFailedSrc(cleaned);
      }}
      {...props}
    />
  );
}