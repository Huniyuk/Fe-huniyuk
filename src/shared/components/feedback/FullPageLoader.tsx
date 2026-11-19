import { Icon } from '@iconify/react';

export function FullPageLoader() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-surface" role="status">
      <Icon icon="material-symbols:progress-activity" className="size-8 animate-spin text-brand" aria-hidden="true" />
      <span className="sr-only">Memuat…</span>
    </div>
  );
}
