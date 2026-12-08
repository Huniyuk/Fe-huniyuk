import { useEffect, useId } from 'react';
import { createPortal } from 'react-dom';
import { Icon } from '@iconify/react';
import { waLink } from '@/shared/utils/whatsapp';
import { cn } from '@/shared/utils/cn';
import type { ReservationItem } from '@/features/owner-reservations/types/reservations.type';

interface ReservationDetailDialogProps {
  item: ReservationItem | null;
  onClose: () => void;
}

export function ReservationDetailDialog({ item, onClose }: ReservationDetailDialogProps) {
  const titleId = useId();

  useEffect(() => {
    if (!item) return undefined;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const statusTone =
    item.state === 'disetujui'
      ? 'bg-emerald-50 text-emerald-700'
      : item.state === 'ditolak'
        ? 'bg-red-50 text-red-600'
        : 'bg-amber-50 text-amber-700';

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
          <div className="min-w-0">
            <span className={cn('inline-block rounded-full px-2.5 py-0.5 text-2xs font-bold', statusTone)}>
              {item.paymentBadge}
            </span>
            <h2 id={titleId} className="mt-1.5 text-lg font-bold text-ink">
              Detail Pengajuan Reservasi
            </h2>
            <p className="text-xs text-muted">{item.kosName}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail reservasi"
            className="flex size-8 shrink-0 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
          >
            <Icon icon="material-symbols:close" className="size-5" aria-hidden="true" />
          </button>
        </header>

        <div className="flex max-h-[70vh] flex-col gap-4 overflow-y-auto px-6 py-5 text-sm">
          <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <dt className="text-2xs font-semibold text-muted uppercase">Calon Penghuni</dt>
              <dd className="mt-0.5 font-bold text-ink">{item.tenantName}</dd>
            </div>
            <div>
              <dt className="text-2xs font-semibold text-muted uppercase">No. Telepon / WA</dt>
              <dd className="mt-0.5 font-medium text-ink">{item.phone ?? '-'}</dd>
            </div>
            <div>
              <dt className="text-2xs font-semibold text-muted uppercase">Properti / Kamar</dt>
              <dd className="mt-0.5 font-semibold text-ink">{item.roomName}</dd>
              {item.roomType && item.roomType !== item.roomName && <dd className="text-xs text-muted">{item.roomType}</dd>}
            </div>
            <div>
              <dt className="text-2xs font-semibold text-muted uppercase">Jadwal Check-in</dt>
              <dd className="mt-0.5 font-medium text-ink">{item.checkinSchedule}</dd>
            </div>
            <div>
              <dt className="text-2xs font-semibold text-muted uppercase">Durasi Sewa</dt>
              <dd className="mt-0.5 font-medium text-ink">{item.durationLabel}</dd>
              <dd className="text-xs text-muted">{item.durationPeriod}</dd>
            </div>
            <div>
              <dt className="text-2xs font-semibold text-muted uppercase">Total Harga Sewa</dt>
              <dd className="mt-0.5 text-base font-extrabold text-brand">{item.totalPriceLabel}</dd>
            </div>
          </dl>

          {item.note && (
            <div className="rounded-xl border border-slate-200 bg-surface-low/60 p-3 text-xs text-body">
              <strong className="font-semibold text-ink">Catatan Calon Penghuni:</strong> {item.note}
            </div>
          )}

          {item.rejectionReason && (
            <div className="rounded-xl border border-red-200 bg-red-50/70 p-3 text-xs text-red-700">
              <strong className="font-semibold">Alasan Penolakan:</strong> {item.rejectionReason}
            </div>
          )}
        </div>

        <footer className="flex flex-wrap items-center justify-end gap-2.5 border-t border-slate-200/70 bg-surface-low/60 px-6 py-4">
          {item.phone && (
            <a
              href={waLink(item.phone)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-ink hover:bg-slate-50"
            >
              <Icon icon="ic:baseline-whatsapp" className="size-4 text-emerald-600" aria-hidden="true" />
              Chat WhatsApp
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
