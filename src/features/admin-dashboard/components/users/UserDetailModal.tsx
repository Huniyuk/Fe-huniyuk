import { useEffect, useId } from 'react';
import { createPortal } from 'react-dom';
import { Icon } from '@iconify/react';
import { SafeImage } from '@/shared/components/ui/SafeImage';
import { waLink } from '@/shared/utils/whatsapp';
import type { AdminUserRowData } from '@/features/admin-dashboard/types/admin-users.type';

const TONE_CLASSES: Record<AdminUserRowData['avatarTone'], string> = {
  brand: 'bg-brand/12 text-brand',
  sky: 'bg-sky-100 text-sky-700',
  amber: 'bg-amber-100 text-amber-700',
  violet: 'bg-violet-100 text-violet-700',
};

interface UserDetailModalProps {
  user: AdminUserRowData | null;
  onClose: () => void;
}

export function UserDetailModal({ user, onClose }: UserDetailModalProps) {
  const titleId = useId();

  useEffect(() => {
    if (!user) return undefined;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [user, onClose]);

  if (!user) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl animate-[dialog-in_160ms_ease-out]"
      >
        <header className="flex items-start justify-between gap-4 border-b border-slate-200/70 bg-linear-to-r from-teal-50 to-white px-6 py-5">
          <div className="flex min-w-0 items-center gap-3.5">
            <SafeImage
              src={user.avatar}
              alt={user.name}
              className="size-12 shrink-0 rounded-full object-cover"
              fallback={
                <div className={`flex size-12 shrink-0 items-center justify-center rounded-full text-sm font-extrabold ${TONE_CLASSES[user.avatarTone]}`}>
                  {user.initials}
                </div>
              }
            />
            <div className="min-w-0">
              <h2 id={titleId} className="truncate text-lg font-bold text-ink">
                {user.name}
              </h2>
              <p className="text-xs text-muted">
                {user.displayId} • {user.roleLabel}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail pengguna"
            className="flex size-8 shrink-0 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
          >
            <Icon icon="material-symbols:close" className="size-5" aria-hidden="true" />
          </button>
        </header>

        <dl className="grid grid-cols-1 gap-4 px-6 py-5 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-2xs font-semibold text-muted uppercase">Email</dt>
            <dd className="mt-0.5 font-medium break-all text-ink">{user.email}</dd>
          </div>
          <div>
            <dt className="text-2xs font-semibold text-muted uppercase">Nomor Telepon / WA</dt>
            <dd className="mt-0.5 font-medium text-ink">{user.phone}</dd>
          </div>
          <div>
            <dt className="text-2xs font-semibold text-muted uppercase">Info Properti / Kamar</dt>
            <dd className="mt-0.5 font-semibold text-ink">{user.relatedPrimary}</dd>
            {user.relatedSecondary && <dd className="text-xs text-muted">{user.relatedSecondary}</dd>}
          </div>
          <div>
            <dt className="text-2xs font-semibold text-muted uppercase">Status &amp; Bergabung</dt>
            <dd className="mt-0.5 font-semibold text-ink">{user.activityText}</dd>
            <dd className="text-xs text-muted">{user.joinedDate}</dd>
          </div>
        </dl>

        <footer className="flex flex-wrap items-center justify-end gap-2.5 border-t border-slate-200/70 bg-surface-low/60 px-6 py-4">
          {user.phone && user.phone !== '-' && (
            <a
              href={waLink(user.phone)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-ink hover:bg-slate-50"
            >
              <Icon icon="ic:baseline-whatsapp" className="size-4 text-emerald-600" aria-hidden="true" />
              Hubungi WhatsApp
            </a>
          )}
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-brand px-5 py-2 text-xs font-semibold text-white hover:brightness-110"
          >
            Tutup
          </button>
        </footer>
      </div>
    </div>,
    document.body,
  );
}
