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
    <ActionDialog
      open={open}
      onClose={onClose}
      illustration="/images/mascots/mascot-question.webp"
      title={title}
      description={description}
    >
      <button type="button" onClick={onClose} className={dialogButton.outline}>
        {cancelLabel}
      </button>
      <button type="button" onClick={onConfirm} disabled={loading} className={dialogButton.danger}>
        {loading ? 'Memproses…' : confirmLabel}
      </button>
    </ActionDialog>
  );
}

const RESULTS = {
  deleted: { illustration: '/images/mascots/mascot-cheer.webp', action: 'Tutup Jendela', outline: true },
  saved: { illustration: '/images/mascots/mascot-sparkle.webp', action: 'Selesai', outline: false },
  secured: { illustration: '/images/mascots/mascot-sparkle.webp', action: 'Mengerti', outline: false },
  resolved: { illustration: '/images/mascots/mascot-sparkle.webp', action: 'Beri Ulasan Teknisi', outline: false },
  processing: { illustration: '/images/mascots/mascot-clipboard.webp', action: 'Pantau Status Tiket', outline: false },
  booking: { illustration: '/images/mascots/mascot-key.webp', action: 'Lihat Pengajuan', outline: false },
  rejected: { illustration: '/images/mascots/mascot-cry.webp', action: 'Mengerti', outline: false },
  approved: { illustration: '/images/mascots/mascot-cheer.webp', action: 'Lihat Reservasi', outline: false },
} as const;

export type ResultVariant = keyof typeof RESULTS;

interface ResultDialogProps {
  open: boolean;
  onClose: () => void;
  variant: ResultVariant;
  title: string;
  description: ReactNode;
  actionLabel?: string;
  onAction?: () => void;
}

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
