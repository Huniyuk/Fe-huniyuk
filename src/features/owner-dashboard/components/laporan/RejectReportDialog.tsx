import { useState } from 'react';
import { cn } from '@/shared/utils/cn';
import { waLink } from '@/shared/utils/whatsapp';
import { FormDialog } from '@/shared/components/feedback/FormDialog';
import { dialogButton } from '@/shared/components/feedback/dialog-button';
import { ReportSubject, fieldError, fieldLabel } from '@/features/owner-dashboard/components/laporan/ReportSubject';
import { NoteField } from '@/features/owner-dashboard/components/laporan/NoteField';
import type { ReportCardData } from '@/features/owner-dashboard/types/owner-report.type';

const OTHER = 'Lainnya (Tulis alasan khusus)';

const REASONS = [
  { label: 'Kerusakan akibat kelalaian pemakaian penyewa', hint: 'Sesuai klausul perjanjian sewa, biaya perbaikan dibebankan kepada penyewa kos.' },
  { label: 'Deskripsi atau foto bukti keluhan kurang jelas / tidak valid', hint: 'Penghuni diminta mengirim ulang laporan dengan deskripsi dan foto yang jelas.' },
  { label: 'Fasilitas milik pribadi penyewa (bukan inventaris kos)', hint: 'Perbaikan barang pribadi menjadi tanggung jawab penghuni.' },
  { label: 'Laporan duplikat (sudah dalam antrean perbaikan sebelumnya)', hint: 'Penanganan mengikuti tiket laporan sebelumnya yang masih berjalan.' },
  { label: OTHER, hint: 'Tuliskan alasan khusus pada kolom penjelasan di bawah.' },
];

interface RejectReportDialogProps {
  report: ReportCardData;
  loading: boolean;
  onClose: () => void;
  onSubmit: (note: string) => void;
}

export function RejectReportDialog({ report, loading, onClose, onSubmit }: RejectReportDialogProps) {
  const [reason, setReason] = useState('');
  const [text, setText] = useState('');
  const [notifyWa, setNotifyWa] = useState(Boolean(report.tenantPhone));
  const [tried, setTried] = useState(false);
  const valid = Boolean(reason) && text.trim().length >= 10;

  const submit = () => {
    setTried(true);
    if (!valid) return;
    const note = `${reason === OTHER ? 'Lainnya' : reason}. ${text.trim()}`;
    if (notifyWa && report.tenantPhone) {
      const message = `Halo ${report.tenant}, laporan "${report.title}" (${report.roomLabel}) kami tolak. Alasan: ${note}`;
      window.open(waLink(report.tenantPhone, message), '_blank', 'noopener');
    }
    onSubmit(note);
  };

  return (
    <FormDialog
      open
      tone="danger"
      icon="material-symbols:warning-outline-rounded"
      title="Tolak Laporan Kerusakan"
      subtitle="Laporan akan dibatalkan dengan pemberitahuan ke penyewa"
      onClose={onClose}
      onSubmit={submit}
      footer={
        <>
          <button type="button" onClick={onClose} className={cn(dialogButton.outline, 'flex-none px-6')}>
            Batal
          </button>
          <button type="submit" disabled={loading} className={cn(dialogButton.danger, 'flex-none px-6')}>
            {loading ? 'Memproses…' : 'Konfirmasi Tolak Laporan'}
          </button>
        </>
      }
    >
      <ReportSubject r={report} />
      <fieldset className="flex flex-col gap-2">
        <legend className={cn(fieldLabel, 'mb-2')}>
          PILIH ALASAN PENOLAKAN <span className="text-danger">*</span>
        </legend>
        {REASONS.map((r) => (
          <label
            key={r.label}
            className={cn(
              'flex cursor-pointer items-start gap-3 rounded-xl border px-3.5 py-3 text-sm transition',
              reason === r.label ? 'border-danger/40 bg-danger-soft/40 text-ink' : 'border-slate-200 text-ink hover:bg-surface-low',
            )}
          >
            <input type="radio" name="reason" value={r.label} checked={reason === r.label} onChange={() => setReason(r.label)} className="mt-0.5 size-4 shrink-0 accent-red-600" />
            <span className="flex flex-col gap-0.5">
              <span className="font-medium">{r.label}</span>
              {reason === r.label && <span className="text-2xs text-body">{r.hint}</span>}
            </span>
          </label>
        ))}
        {tried && !reason && <p className={fieldError}>Pilih salah satu alasan penolakan.</p>}
      </fieldset>
      <NoteField
        id="reject-note"
        label="PENJELASAN / CATATAN UNTUK PENGHUNI"
        required
        value={text}
        onChange={setText}
        error={tried && text.trim().length < 10 ? 'Penjelasan minimal 10 karakter.' : undefined}
        placeholder="Jelaskan alasan penolakan secara sopan dan jelas kepada penghuni..."
      />
      <label
        className={cn(
          'flex items-center gap-3 rounded-xl border border-slate-200 bg-surface-low/60 px-3.5 py-3 text-xs text-body',
          report.tenantPhone ? 'cursor-pointer' : 'cursor-not-allowed opacity-60',
        )}
      >
        <input
          type="checkbox"
          checked={notifyWa}
          disabled={!report.tenantPhone}
          onChange={(e) => setNotifyWa(e.target.checked)}
          className="size-4 shrink-0 accent-brand"
        />
        <span>
          Kirim notifikasi alasan penolakan via <b className="font-semibold text-brand-green">WhatsApp</b> & Aplikasi ke penghuni
          {!report.tenantPhone && ' (nomor WhatsApp penghuni belum tersedia)'}
        </span>
      </label>
    </FormDialog>
  );
}
