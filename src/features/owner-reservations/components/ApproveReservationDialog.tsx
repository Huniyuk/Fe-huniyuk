import { useState } from 'react';
import { toast } from 'sonner';
import { cn } from '@/shared/utils/cn';
import { getErrorMessage } from '@/shared/utils/error-handler';
import { FormDialog } from '@/shared/components/feedback/FormDialog';
import { dialogButton } from '@/shared/components/feedback/dialog-button';
import { fieldControl, fieldError, fieldLabel } from '@/shared/components/form/form-styles';
import { useDecideReservation, useKosRooms } from '@/features/owner-reservations/hooks/useReservations';

export interface ApproveTarget {
  id: string;
  kostId: string | null;
  kamarId: string | null;
  tenantName: string;
  kosName: string;
}

export function ApproveReservationDialog({ target, onClose }: { target: ApproveTarget; onClose: () => void }) {
  const rooms = useKosRooms(target.kostId);
  const decide = useDecideReservation();
  const [kamarId, setKamarId] = useState(target.kamarId ?? '');
  const [error, setError] = useState<string | null>(null);

  const list = rooms.data ?? [];
  const needRoom = list.length > 0;

  const submit = () => {
    if (needRoom && !kamarId) {
      setError('Pilih kamar untuk penyewa ini.');
      return;
    }
    decide.mutate(
      { id: target.id, state: 'disetujui', kamarId: kamarId || undefined },
      {
        onSuccess: () => {
          toast.success(`Reservasi ${target.tenantName} disetujui. Tagihan terbit untuk penyewa.`);
          onClose();
        },
        onError: (e) => toast.error(getErrorMessage(e)),
      },
    );
  };

  return (
    <FormDialog
      open
      icon="material-symbols:how-to-reg-outline"
      title="Setujui Reservasi"
      subtitle={`${target.tenantName} • ${target.kosName}`}
      onClose={onClose}
      onSubmit={submit}
      footer={
        <>
          <button type="button" onClick={onClose} className={cn(dialogButton.outline, 'flex-none px-6')}>
            Batal
          </button>
          <button type="submit" disabled={decide.isPending || rooms.isPending} className={cn(dialogButton.primary, 'flex-none px-6')}>
            {decide.isPending ? 'Menyimpan…' : 'Setujui & Terbitkan Tagihan'}
          </button>
        </>
      }
    >
      {rooms.isPending ? (
        <div role="status" aria-label="Memuat kamar" className="h-12 animate-pulse rounded-xl bg-surface-mid" />
      ) : rooms.isError ? (
        <p className={fieldError}>{getErrorMessage(rooms.error)}</p>
      ) : needRoom ? (
        <div className="flex flex-col gap-2">
          <label htmlFor="approve-room" className={fieldLabel}>
            Tempatkan di kamar <span className="text-danger">*</span>
          </label>
          <select
            id="approve-room"
            value={kamarId}
            onChange={(e) => {
              setKamarId(e.target.value);
              setError(null);
            }}
            aria-invalid={Boolean(error)}
            className={fieldControl}
          >
            <option value="">-- Pilih kamar --</option>
            {list.map((r) => (
              <option key={r.id} value={r.id} disabled={r.unitsLeft <= 0 && r.id !== target.kamarId}>
                {r.label} — {r.unitsLeft > 0 ? `${r.unitsLeft} unit tersedia` : 'penuh'}
              </option>
            ))}
          </select>
          {error && <p className={fieldError}>{error}</p>}
          <p className="text-2xs text-muted">Stok kamar berkurang satu dan tagihan dihitung dari harga kamar yang dipilih.</p>
        </div>
      ) : (
        <p className="text-sm text-body">Kos ini belum punya data kamar, jadi reservasi disetujui tanpa penempatan kamar.</p>
      )}
    </FormDialog>
  );
}
