import type { ReactNode } from 'react';
import { ActionDialog } from '@/shared/components/feedback/ActionDialog';
import { dialogButton } from '@/shared/components/feedback/dialog-button';

interface ConfirmDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title?: string;
  description: ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  loading?: boolean;
}

/** Popup konfirmasi tindakan berbahaya (Figma: "Hapus"). */
export function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title = 'Apakah Anda yakin ingin hapus?',
  description,
  confirmLabel = 'Hapus',
  cancelLabel = 'Kembali',
  loading = false,
}: ConfirmDialogProps) {
  return (
    <ActionDialog open={open} onClose={onClose} title={title} description={description}>
      <button type="button" onClick={onClose} className={dialogButton.outline}>
        {cancelLabel}
      </button>
      <button type="button" onClick={onConfirm} disabled={loading} className={dialogButton.danger}>
        {loading ? 'Memproses…' : confirmLabel}
      </button>
    </ActionDialog>
  );
}

/** Varian popup hasil, sesuai frame Figma. */
const RESULTS = {
  deleted: { illustration: '/images/illustrations/deleted.svg', action: 'Tutup Jendela', outline: true },
  saved: { illustration: '/images/illustrations/saved.svg', action: 'Oke, Mengerti', outline: false },
  secured: { illustration: '/images/illustrations/secured.svg', action: 'Selesai', outline: false },
  resolved: { illustration: '/images/illustrations/resolved.svg', action: 'Beri Ulasan Teknisi', outline: false },
  // Ilustrasi "Laporan" belum terunduh (limit Figma) — sementara memakai ilustrasi "resolved".
  processing: { illustration: '/images/illustrations/resolved.svg', action: 'Pantau Status Tiket', outline: false },
} as const;

export type ResultVariant = keyof typeof RESULTS;

interface ResultDialogProps {
  open: boolean;
  onClose: () => void;
  variant: ResultVariant;
  title: string;
  description: ReactNode;
  /** Ganti label tombol bawaan varian. */
  actionLabel?: string;
  /** Aksi tombol utama (default: tutup). */
  onAction?: () => void;
}

/** Popup hasil aksi (Figma: Berhasil di simpan, Sudah di hapus, Berhasil, Pengaduan selesai, Laporan). */
export function ResultDialog({ open, onClose, variant, title, description, actionLabel, onAction }: ResultDialogProps) {
  const v = RESULTS[variant];
  return (
    <ActionDialog open={open} onClose={onClose} illustration={v.illustration} title={title} description={description}>
      <button type="button" onClick={onAction ?? onClose} className={v.outline ? dialogButton.outline : dialogButton.primary}>
        {actionLabel ?? v.action}
      </button>
    </ActionDialog>
  );
}
