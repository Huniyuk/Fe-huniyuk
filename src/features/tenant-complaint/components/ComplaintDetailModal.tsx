import { useEffect } from 'react';
import { Icon } from '@iconify/react';
import { SafeImage } from '@/shared/components/ui/SafeImage';
import type { Complaint } from '@/features/tenant-complaint/types/complaint.type';

const FALLBACK_PROOF_PHOTO =
  'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1000&q=80';

interface ComplaintDetailModalProps {
  complaint: Complaint | null;
  onClose: () => void;
  onContactManager?: (complaint: Complaint) => void;
  onReviewConfirm?: (complaint: Complaint) => void;
}

function extractRoomBadge(roomLabel?: string): string {
  if (!roomLabel) return '108';
  const digitMatch = roomLabel.match(/\d+[A-Za-z]?/);
  if (digitMatch) return digitMatch[0];
  return roomLabel.replace(/^kamar\s*/i, '').trim().slice(0, 4).toUpperCase() || '108';
}

function renderFormattedRejection(text?: string) {
  const fallback =
    'Kerusakan akibat kelalaian pemakaian penyewa — Sesuai klausul perjanjian sewa, biaya perbaikan dibebankan kepada penyewa kos.';
  const content = text?.trim() || fallback;
  const separator = content.includes('—') ? '—' : content.includes(' - ') ? ' - ' : null;

  if (!separator) return <span>{content}</span>;

  const [lead, ...rest] = content.split(separator);
  return (
    <>
      <strong className="font-bold text-ink">{lead.trim()}</strong> {separator.trim()} {rest.join(separator).trim()}
    </>
  );
}

export function ComplaintDetailModal({
  complaint,
  onClose,
  onContactManager,
  onReviewConfirm,
}: ComplaintDetailModalProps) {
  useEffect(() => {
    if (!complaint) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [complaint, onClose]);

  if (!complaint) return null;

  const isRejected = complaint.status === 'Ditolak';
  const roomNumber = extractRoomBadge(complaint.roomLabel);
  const proofPhoto = complaint.proofPhotoUrl || FALLBACK_PROOF_PHOTO;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="complaint-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[540px] overflow-hidden rounded-3xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Modal */}
        <div
          className={`flex items-start justify-between gap-4 border-b px-6 py-5 ${
            isRejected
              ? 'border-danger/15 bg-danger-soft/45'
              : 'border-brand/15 bg-brand/6'
          }`}
        >
          <div className="flex items-center gap-3.5">
            <div
              className={`flex size-11 shrink-0 items-center justify-center rounded-2xl ${
                isRejected
                  ? 'border border-danger/20 bg-danger-soft text-danger'
                  : 'bg-brand text-white shadow-xs'
              }`}
            >
              <Icon
                icon={
                  isRejected
                    ? 'material-symbols:warning-outline-rounded'
                    : 'material-symbols:check-circle-outline-rounded'
                }
                className="size-6"
              />
            </div>

            <div>
              <h2 id="complaint-modal-title" className="text-lg font-extrabold text-ink">
                {isRejected ? 'Detail Laporan: Ditolak' : 'Detail Laporan: Selesai Diperbaiki'}
              </h2>
              <p
                className={`mt-0.5 text-xs font-medium ${
                  isRejected ? 'text-danger' : 'text-brand'
                }`}
              >
                {isRejected
                  ? 'Laporan tidak dapat diproses oleh pengelola kos'
                  : 'Fasilitas kamar Anda telah selesai ditangani teknisi'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal"
            className="flex size-8 items-center justify-center rounded-full text-muted transition hover:bg-black/5 hover:text-ink"
          >
            <Icon icon="material-symbols:close-rounded" className="size-5" />
          </button>
        </div>

        {/* Body Modal */}
        <div className="max-h-[75vh] space-y-5 overflow-y-auto px-6 py-5">
          {/* Kartu Ringkasan Tiket */}
          <div
            className={`flex items-center justify-between gap-3 rounded-2xl border p-4 ${
              isRejected
                ? 'border-line bg-surface-mid/45'
                : 'border-brand/25 bg-brand/5'
            }`}
          >
            <div className="flex min-w-0 items-center gap-3.5">
              <div
                className={`flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-xl px-1 text-sm font-extrabold ${
                  isRejected
                    ? 'border border-brand/25 bg-white text-brand'
                    : 'bg-brand text-white'
                }`}
              >
                {roomNumber}
              </div>

              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-ink">
                  {complaint.roomLabel || 'Kamar Hunian'} &bull; Tiket #{complaint.id}
                </p>
                <p className="mt-0.5 truncate text-xs text-body">
                  <span className={isRejected ? 'text-muted' : 'font-semibold text-brand'}>
                    {isRejected ? 'Masalah:' : 'Keluhan:'}
                  </span>{' '}
                  {complaint.title}
                </p>
              </div>
            </div>

            {isRejected ? (
              <span className="shrink-0 rounded-full border border-danger/25 bg-danger-soft px-3 py-1 text-[11px] font-bold text-danger-ink">
                Ditolak
              </span>
            ) : (
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-brand/25 bg-white px-3 py-1 text-[11px] font-bold text-brand">
                <span className="size-1.5 rounded-full bg-brand" />
                {complaint.status}
              </span>
            )}
          </div>

          {isRejected ? (
            <>
              {/* Alasan Penolakan */}
              <div className="space-y-2">
                <h3 className="text-[11px] font-extrabold tracking-wider text-muted uppercase">
                  Alasan Penolakan
                </h3>
                <div className="rounded-2xl border border-danger/25 bg-danger-soft/45 p-4 text-xs leading-relaxed text-body">
                  {renderFormattedRejection(complaint.rejectionReason)}
                </div>
              </div>

              {/* Catatan dari Pengelola */}
              <div className="space-y-2">
                <h3 className="text-[11px] font-extrabold tracking-wider text-muted uppercase">
                  Catatan dari Pengelola
                </h3>
                <div className="rounded-2xl border border-line bg-surface-mid/45 p-4 text-xs leading-relaxed text-body">
                  {complaint.managerNote}
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Bukti Foto Hasil Perbaikan */}
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-[11px] font-extrabold tracking-wider text-muted uppercase">
                    Bukti Foto Hasil Perbaikan
                  </h3>
                  <span className="rounded-full bg-brand/10 px-2.5 py-0.5 text-[11px] font-bold text-brand">
                    1 Foto Terunggah
                  </span>
                </div>

                <div className="relative h-48 overflow-hidden rounded-2xl bg-surface-mid sm:h-52">
                  <SafeImage
                    src={proofPhoto}
                    alt={`Bukti perbaikan ${complaint.title}`}
                    className="size-full object-cover"
                  />

                  <div className="absolute inset-x-0 top-0 flex flex-wrap items-center justify-between gap-2 p-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-black/75 px-3 py-1 text-[10px] font-bold tracking-wide text-emerald-400 uppercase backdrop-blur-xs">
                      <span className="size-1.5 rounded-full bg-emerald-400" />
                      TERVERIFIKASI SELESAI - {complaint.technicianName}
                    </span>

                    <span className="rounded-lg bg-black/70 px-2.5 py-1 text-[10px] font-semibold text-white/95 backdrop-blur-xs">
                      {complaint.completedAtText}
                    </span>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-4 pt-6 pb-3 text-white">
                    <div className="flex items-center gap-1.5 text-xs font-bold">
                      <Icon icon="material-symbols:image-outline" className="size-4 text-emerald-400" />
                      <span>{complaint.proofFileName}</span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-white/80">{complaint.proofFileMeta}</p>
                  </div>
                </div>
              </div>

              {/* Keterangan Pengerjaan */}
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-[11px] font-extrabold tracking-wider text-muted uppercase">
                    Keterangan Pengerjaan
                  </h3>
                  <span className="rounded-full bg-brand/10 px-2.5 py-0.5 text-[11px] font-bold text-brand">
                    Rinci &amp; Tuntas
                  </span>
                </div>

                <div className="rounded-2xl border border-line bg-surface-mid/45 p-4 text-xs leading-relaxed text-body">
                  {complaint.workNote}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer Action */}
        <div className="flex items-center justify-end gap-2.5 border-t border-line bg-surface-mid/35 px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-xl border border-line bg-white px-4 py-2.5 text-xs font-bold text-ink transition hover:bg-surface-mid"
          >
            Tutup
          </button>

          {isRejected ? (
            <button
              type="button"
              onClick={() => {
                onContactManager?.(complaint);
                onClose();
              }}
              className="cursor-pointer rounded-xl bg-danger px-5 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-danger/90"
            >
              Hubungi Pengelola
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                onReviewConfirm?.(complaint);
                onClose();
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-brand px-5 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-brand/90"
            >
              <Icon icon="material-symbols:check-rounded" className="size-4" />
              <span>Beri Ulasan &amp; Konfirmasi</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}