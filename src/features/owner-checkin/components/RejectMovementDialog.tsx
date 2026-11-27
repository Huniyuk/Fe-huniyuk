import { useState } from 'react';
import { FormDialog } from '@/shared/components/feedback/FormDialog';
import { dialogButton } from '@/shared/components/feedback/dialog-button';
import { cn } from '@/shared/utils/cn';
import type { MovementRequest } from '@/features/owner-checkin/types/checkin.type';

const MAX = 500;

interface RejectMovementDialogProps {
  item: MovementRequest;
  loading: boolean;
  onClose: () => void;
  onConfirm: (reason: string) => void;
}

export function RejectMovementDialog({ item, loading, onClose, onConfirm }: RejectMovementDialogProps) {
  const [reason, setReason] = useState('');
  const [error, setError] = useState<string | null>(null);

  const submit = () => {
    const value = reason.trim();
    if (!value) {
      setError('Alasan penolakan wajib diisi.');
      return;
    }
    onConfirm(value);
  };

  return (
    <FormDialog
      open
      tone="danger"
      icon="material-symbols:block"
      title="Tolak permohonan check-in?"
      subtitle={`${item.tenant} • ${item.kosName}`}
      onClose={onClose}
      onSubmit={submit}
      footer={
        <>
          <button type="button" onClick={onClose} className={cn(dialogButton.outline, 'flex-none px-6')}>
            Batal
          </button>
          <button type="submit" disabled={loading} className={cn(dialogButton.danger, 'flex-none px-6')}>
            {loading ? 'Memproses…' : 'Tolak Permohonan'}
          </button>
        </>
      }
    >
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-3">
          <label htmlFor="alasan-tolak" className="text-sm font-semibold text-ink">
            Alasan penolakan <span className="text-danger">*</span>
          </label>
          <span className="text-2xs text-muted">
            {reason.length} / {MAX} karakter
          </span>
        </div>
        <textarea
          id="alasan-tolak"
          rows={4}
          maxLength={MAX}
          value={reason}
          onChange={(e) => {
            setReason(e.target.value);
            setError(null);
          }}
          aria-invalid={Boolean(error)}
          placeholder="Contoh: kamar sudah terisi pada tanggal tersebut."
          className="w-full rounded-xl border border-line bg-surface-low p-3 text-sm text-ink outline-none focus:border-brand focus:bg-white"
        />
        {error && (
          <p role="alert" className="text-xs text-danger">
            {error}
          </p>
        )}
        <p className="text-2xs text-muted">Alasan akan dikirim ke penyewa sebagai notifikasi.</p>
      </div>
    </FormDialog>
  );
}
