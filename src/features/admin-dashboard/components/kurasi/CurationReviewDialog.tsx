import { useState } from 'react';
import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import { formatRupiah } from '@/shared/utils/format-currency';
import { FormDialog } from '@/shared/components/feedback/FormDialog';
import { SafeImage } from '@/shared/components/ui/SafeImage';
import { dialogButton } from '@/shared/components/feedback/dialog-button';
import { CurationChecks, CurationStatusPill } from '@/features/admin-dashboard/components/kurasi/CurationRow';
import type { CurationDecision, CurationRowData } from '@/features/admin-dashboard/types/admin-curation.type';

const DECISIONS: { value: CurationDecision; label: string; hint: string; active: string }[] = [
  { value: 'terverifikasi', label: 'Setujui & Publikasikan', hint: 'Kos tampil di katalog publik.', active: 'border-brand bg-aqua/30' },
  { value: 'perlu_revisi', label: 'Minta Revisi', hint: 'Pemilik melengkapi data lalu mengajukan ulang.', active: 'border-amber-400 bg-amber-400/10' },
  { value: 'ditolak', label: 'Tolak Listing', hint: 'Listing tidak memenuhi standar platform.', active: 'border-danger bg-danger-soft/40' },
];

const DEFAULT_NOTE: Record<CurationDecision, string> = {
  terverifikasi: 'Data kos telah diverifikasi dan disetujui.',
  perlu_revisi: '',
  ditolak: '',
};

interface CurationReviewDialogProps {
  row: CurationRowData;
  loading: boolean;
  onClose: () => void;
  onSubmit: (decision: CurationDecision, note: string) => void;
}

export function CurationReviewDialog({ row, loading, onClose, onSubmit }: CurationReviewDialogProps) {
  const [decision, setDecision] = useState<CurationDecision>(row.complete ? 'terverifikasi' : 'perlu_revisi');
  const [note, setNote] = useState(row.note ?? '');
  const [tried, setTried] = useState(false);
  const needsNote = decision !== 'terverifikasi';
  const noteErr = tried && needsNote && note.trim().length < 10;

  const submit = () => {
    setTried(true);
    if (needsNote && note.trim().length < 10) return;
    onSubmit(decision, note.trim() || DEFAULT_NOTE[decision]);
  };

  return (
    <FormDialog
      open
      tone={decision === 'ditolak' ? 'danger' : 'brand'}
      icon="material-symbols:domain-verification"
      title="Tinjau & Kurasi Properti"
      subtitle={`${row.name} • diajukan oleh ${row.owner}`}
      onClose={onClose}
      onSubmit={submit}
      footer={
        <>
          <button type="button" onClick={onClose} className={cn(dialogButton.outline, 'flex-none px-6')}>
            Batal
          </button>
          <button type="submit" disabled={loading} className={cn(decision === 'ditolak' ? dialogButton.danger : dialogButton.primary, 'flex-none px-6')}>
            {loading ? 'Menyimpan…' : 'Simpan Keputusan'}
          </button>
        </>
      }
    >
      <div className="flex gap-4">
        <div className="h-24 w-32 shrink-0 overflow-hidden rounded-xl bg-surface-mid">
          <SafeImage
            src={row.photo}
            alt={`Foto ${row.name}`}
            className="size-full object-cover"
            fallback={<Icon icon="material-symbols:apartment" className="size-full p-6 text-subtle" aria-hidden="true" />}
          />
        </div>
        <div className="flex min-w-0 flex-col gap-1">
          <CurationStatusPill status={row.status} className="self-start" />
          <p className="text-xs text-body">
            {row.type} • {row.rooms} Kamar • {row.price ? `${formatRupiah(row.price)}/bulan` : 'Harga belum diisi'}
          </p>
          <p className="text-xs text-body">{row.address}</p>
        </div>
      </div>
      {row.description && <p className="rounded-xl bg-surface-low px-4 py-3 text-sm text-body">{row.description}</p>}
      <div className="flex flex-col gap-2">
        <p className="text-2xs font-bold tracking-label text-body">KELENGKAPAN DATA</p>
        <CurationChecks checks={row.checks} />
        {row.facilities.length > 0 && <p className="text-xs text-muted">Fasilitas: {row.facilities.join(', ')}</p>}
      </div>
      <fieldset className="flex flex-col gap-2">
        <legend className="mb-2 text-2xs font-bold tracking-label text-body">KEPUTUSAN KURASI *</legend>
        {DECISIONS.map((d) => (
          <label key={d.value} className={cn('flex cursor-pointer items-start gap-3 rounded-xl border px-3.5 py-2.5 transition', decision === d.value ? d.active : 'border-slate-200 hover:bg-surface-low')}>
            <input type="radio" name="decision" checked={decision === d.value} onChange={() => setDecision(d.value)} className="mt-0.5 size-4 accent-teal-600" />
            <span>
              <span className="block text-sm font-semibold text-ink">{d.label}</span>
              <span className="block text-2xs text-muted">{d.hint}</span>
            </span>
          </label>
        ))}
      </fieldset>
      <div className="flex flex-col gap-2">
        <label htmlFor="curation-note" className="text-2xs font-bold tracking-label text-body">
          CATATAN UNTUK PEMILIK {needsNote ? '*' : ''}
        </label>
        <textarea
          id="curation-note"
          rows={3}
          maxLength={500}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          aria-invalid={noteErr || undefined}
          placeholder={needsNote ? 'Contoh: Tambahkan minimal 5 foto kamar dan lengkapi alamat.' : 'Opsional'}
          className="w-full resize-none rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-ink outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 aria-invalid:border-danger"
        />
        {noteErr && <p className="text-2xs font-medium text-danger">Catatan minimal 10 karakter untuk revisi atau penolakan.</p>}
      </div>
    </FormDialog>
  );
}
