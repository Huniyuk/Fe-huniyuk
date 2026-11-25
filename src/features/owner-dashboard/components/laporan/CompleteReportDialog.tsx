import { useState } from 'react';
import { cn } from '@/shared/utils/cn';
import { FormDialog } from '@/shared/components/feedback/FormDialog';
import { dialogButton } from '@/shared/components/feedback/dialog-button';
import { ReportSubject, fieldBox, fieldLabel } from '@/features/owner-dashboard/components/laporan/ReportSubject';
import { NoteField } from '@/features/owner-dashboard/components/laporan/NoteField';
import type { ReportCardData } from '@/features/owner-dashboard/types/owner-report.type';

interface CompleteReportDialogProps {
  report: ReportCardData;
  loading: boolean;
  onClose: () => void;
  onSubmit: (v: { note: string; technician: string }) => void;
}

export function CompleteReportDialog({ report, loading, onClose, onSubmit }: CompleteReportDialogProps) {
  const [note, setNote] = useState('');
  const [technician, setTechnician] = useState(report.technician ?? '');
  const [tried, setTried] = useState(false);

  const submit = () => {
    setTried(true);
    if (note.trim().length < 10) return;
    onSubmit({ note: note.trim(), technician: technician.trim() });
  };

  return (
    <FormDialog
      open
      icon="material-symbols:task-alt"
      title="Konfirmasi Penyelesaian & Terima Laporan"
      subtitle="Tiket akan ditutup dan penghuni menerima notifikasi selesai."
      onClose={onClose}
      onSubmit={submit}
      footer={
        <>
          <button type="button" onClick={onClose} className={cn(dialogButton.outline, 'flex-none px-6')}>
            Kembali
          </button>
          <button type="submit" disabled={loading} className={cn(dialogButton.primary, 'flex-none px-6')}>
            {loading ? 'Memproses…' : 'Konfirmasi Selesai & Tutup Tiket'}
          </button>
        </>
      }
    >
      <ReportSubject r={report} />
      <NoteField
        id="complete-note"
        label="KETERANGAN PENGERJAAN"
        required
        value={note}
        onChange={setNote}
        error={tried && note.trim().length < 10 ? 'Keterangan minimal 10 karakter.' : undefined}
        placeholder="Contoh: Kompresor AC sudah diganti dan freon diisi ulang, AC kembali dingin normal."
      />
      <div className="flex flex-col gap-2">
        <label htmlFor="complete-tech" className={fieldLabel}>
          TEKNISI BERTUGAS
        </label>
        <input id="complete-tech" value={technician} onChange={(e) => setTechnician(e.target.value)} placeholder="Nama teknisi" className={fieldBox} />
      </div>
    </FormDialog>
  );
}
