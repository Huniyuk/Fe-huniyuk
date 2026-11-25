import { useEffect, useState, type ComponentProps, type ReactNode } from 'react';

interface SafeImageProps extends Omit<ComponentProps<'img'>, 'src'> {
  src?: string | null;
  fallback?: ReactNode;
}

function resolveImageUrl(url: string): string {
  const apiBase = import.meta.env.VITE_API_BASE_URL as string | undefined;

  try {
    const parsed = new URL(url, window.location.origin);

    // Jika URL gambar memakai ngrok lama sementara API aktif di server/ngrok lain, samakan origin-nya
    if (parsed.hostname.includes('ngrok') && apiBase) {
      const targetOrigin = new URL(apiBase).origin;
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
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) return <>{fallback}</>;

  const finalSrc = resolveImageUrl(src);

  return (
    <img
      src={finalSrc}
      alt={alt}
      onError={() => {
        console.warn('[SafeImage] Gagal memuat gambar:', finalSrc);
        setFailed(true);
      }}
      {...props}
    />
  );
}