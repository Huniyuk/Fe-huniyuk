import { useEffect } from 'react';
import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import { ComplaintDoneBody, ComplaintRejectedBody } from '@/features/tenant-complaint/components/ComplaintDetailBody';
import type { Complaint } from '@/features/tenant-complaint/types/complaint.type';

interface ComplaintDetailModalProps {
  complaint: Complaint | null;
  onClose: () => void;
  onContactManager?: (complaint: Complaint) => void;
  onReviewConfirm?: (complaint: Complaint) => void;
}

const roomBadge = (label?: string) => label?.match(/\d+[A-Za-z]?/)?.[0] ?? label?.replace(/^kamar\s*/i, '').trim().slice(0, 4).toUpperCase() ?? '-';

export function ComplaintDetailModal({ complaint, onClose, onContactManager, onReviewConfirm }: ComplaintDetailModalProps) {
  useEffect(() => {
    if (!complaint) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [complaint, onClose]);

  if (!complaint) return null;

  const rejected = complaint.status === 'Ditolak';
  const act = (fn?: (c: Complaint) => void) => () => {
    fn?.(complaint);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="complaint-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div className="w-full max-w-[540px] overflow-hidden rounded-3xl bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className={cn('flex items-start justify-between gap-4 border-b px-6 py-5', rejected ? 'border-danger/15 bg-danger-soft/45' : 'border-brand/15 bg-brand/6')}>
          <div className="flex items-center gap-3.5">
            <span className={cn('flex size-11 shrink-0 items-center justify-center rounded-2xl', rejected ? 'border border-danger/20 bg-danger-soft text-danger' : 'bg-brand text-white shadow-xs')}>
              <Icon icon={rejected ? 'material-symbols:warning-outline-rounded' : 'material-symbols:check-circle-outline-rounded'} className="size-6" aria-hidden="true" />
            </span>
            <div>
              <h2 id="complaint-modal-title" className="text-lg font-extrabold text-ink">
                {rejected ? 'Detail Laporan: Ditolak' : 'Detail Laporan: Selesai Diperbaiki'}
              </h2>
              <p className={cn('mt-0.5 text-xs font-medium', rejected ? 'text-danger' : 'text-brand')}>
                {rejected ? 'Laporan tidak dapat diproses oleh pengelola kos' : 'Fasilitas kamar Anda telah selesai ditangani teknisi'}
              </p>
            </div>
          </div>
          <button type="button" onClick={onClose} aria-label="Tutup modal" className="flex size-8 items-center justify-center rounded-full text-muted transition hover:bg-black/5 hover:text-ink">
            <Icon icon="material-symbols:close-rounded" className="size-5" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[75vh] space-y-5 overflow-y-auto px-6 py-5">
          <div className={cn('flex items-center justify-between gap-3 rounded-2xl border p-4', rejected ? 'border-line bg-surface-mid/45' : 'border-brand/25 bg-brand/5')}>
            <div className="flex min-w-0 items-center gap-3.5">
              <span className={cn('flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-xl px-1 text-sm font-extrabold', rejected ? 'border border-brand/25 bg-white text-brand' : 'bg-brand text-white')}>
                {roomBadge(complaint.roomLabel)}
              </span>
              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-ink">
                  {complaint.roomLabel || 'Kamar Hunian'} &bull; Tiket #{complaint.id}
                </p>
                <p className="mt-0.5 truncate text-xs text-body">
                  <span className={rejected ? 'text-muted' : 'font-semibold text-brand'}>{rejected ? 'Masalah:' : 'Keluhan:'}</span> {complaint.title}
                </p>
              </div>
            </div>
            <span className={cn('inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold', rejected ? 'border-danger/25 bg-danger-soft text-danger-ink' : 'border-brand/25 bg-white text-brand')}>
              {!rejected && <span className="size-1.5 rounded-full bg-brand" />}
              {complaint.status}
            </span>
          </div>

          {rejected ? <ComplaintRejectedBody complaint={complaint} /> : <ComplaintDoneBody complaint={complaint} />}
        </div>

        <div className="flex items-center justify-end gap-2.5 border-t border-line bg-surface-mid/35 px-6 py-4">
          <button type="button" onClick={onClose} className="rounded-xl border border-line bg-white px-4 py-2.5 text-xs font-bold text-ink transition hover:bg-surface-mid">
            Tutup
          </button>
          {rejected ? (
            <button type="button" onClick={act(onContactManager)} className="rounded-xl bg-danger px-5 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-danger/90">
              Hubungi Pengelola
            </button>
          ) : (
            <button type="button" onClick={act(onReviewConfirm)} className="inline-flex items-center gap-1.5 rounded-xl bg-brand px-5 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-brand/90">
              <Icon icon="material-symbols:check-rounded" className="size-4" aria-hidden="true" />
              Beri Ulasan &amp; Konfirmasi
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
