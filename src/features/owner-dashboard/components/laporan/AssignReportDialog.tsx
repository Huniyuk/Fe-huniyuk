import { useState } from 'react';
import { cn } from '@/shared/utils/cn';
import { FormDialog } from '@/shared/components/feedback/FormDialog';
import { dialogButton } from '@/shared/components/feedback/dialog-button';
import { ReportSubject, fieldBox, fieldError, fieldLabel } from '@/features/owner-dashboard/components/laporan/ReportSubject';
import { NoteField } from '@/features/owner-dashboard/components/laporan/NoteField';
import type { ReportCardData } from '@/features/owner-dashboard/types/owner-report.type';
import type { UpdateLaporanPayload } from '@/features/owner-dashboard/api/owner.api';

export type Priority = NonNullable<UpdateLaporanPayload['prioritas']>;

const PRIORITIES: { value: Priority; label: string }[] = [
  { value: 'rendah', label: 'Rendah' },
  { value: 'sedang', label: 'Sedang' },
  { value: 'tinggi', label: 'Tinggi' },
  { value: 'darurat', label: 'Darurat' },
];

interface AssignReportDialogProps {
  report: ReportCardData;
  loading: boolean;
  onClose: () => void;
  onSubmit: (v: { technician: string; schedule: string; priority: Priority; note: string }) => void;
}

export function AssignReportDialog({ report, loading, onClose, onSubmit }: AssignReportDialogProps) {
  const [technician, setTechnician] = useState(report.technician ?? '');
  const [schedule, setSchedule] = useState('');
  const [priority, setPriority] = useState<Priority>(report.priorityHigh ? 'tinggi' : 'sedang');
  const [note, setNote] = useState('');
  const [tried, setTried] = useState(false);
  const techErr = tried && technician.trim().length < 3;

  const submit = () => {
    setTried(true);
    if (technician.trim().length < 3) return;
    onSubmit({ technician: technician.trim(), schedule: schedule ? `${schedule.replace('T', ' ')}:00` : '', priority, note: note.trim() });
  };

  return (
    <FormDialog
      open
      icon="material-symbols:engineering-outline"
      title="Tugaskan Teknisi"
      subtitle="Status laporan berubah menjadi Sedang Dikerjakan (On Progress)."
      onClose={onClose}
      onSubmit={submit}
      footer={
        <>
          <button type="button" onClick={onClose} className={cn(dialogButton.outline, 'flex-none px-6')}>
            Batal
          </button>
          <button type="submit" disabled={loading} className={cn(dialogButton.primary, 'flex-none px-6')}>
            {loading ? 'Memproses…' : 'Tugaskan & Proses'}
          </button>
        </>
      }
    >
      <ReportSubject r={report} />
      <div className="flex flex-col gap-2">
        <label htmlFor="assign-tech" className={fieldLabel}>
          NAMA TEKNISI *
        </label>
        <input
          id="assign-tech"
          value={technician}
          onChange={(e) => setTechnician(e.target.value)}
          aria-invalid={techErr || undefined}
          placeholder="Contoh: Pak Joko (Teknisi AC)"
          className={fieldBox}
        />
        {techErr && <p className={fieldError}>Nama teknisi minimal 3 karakter.</p>}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="assign-date" className={fieldLabel}>
            JADWAL PERBAIKAN
          </label>
          <input id="assign-date" type="datetime-local" value={schedule} onChange={(e) => setSchedule(e.target.value)} className={fieldBox} />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="assign-priority" className={fieldLabel}>
            PRIORITAS
          </label>
          <select id="assign-priority" value={priority} onChange={(e) => setPriority(e.target.value as Priority)} className={fieldBox}>
            {PRIORITIES.map((p) => (
              <option key={p.value} value={p.value}>
                {p.label}
              </option>
            ))}
          </select>
        </div>
      </div>
      <NoteField id="assign-note" label="CATATAN PENGERJAAN" value={note} onChange={setNote} rows={3} placeholder="Opsional" />
    </FormDialog>
  );
}
