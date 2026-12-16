import { useState } from 'react';
import { ResultDialog } from '@/shared/components/feedback/dialogs';
import { notifyApiError } from '@/shared/utils/error-handler';
import { useUpdateLaporanStatus } from '@/features/owner-dashboard/hooks/useOwnerDashboard';
import { RejectReportDialog } from '@/features/owner-dashboard/components/laporan/RejectReportDialog';
import { AssignReportDialog } from '@/features/owner-dashboard/components/laporan/AssignReportDialog';
import { CompleteReportDialog } from '@/features/owner-dashboard/components/laporan/CompleteReportDialog';
import type { UpdateLaporanPayload } from '@/features/owner-dashboard/api/owner.api';
import type { ReportDialog } from '@/features/owner-dashboard/types/owner-report.type';

type Done = 'reject' | 'assign' | 'complete';

const RESULT = {
  reject: { variant: 'rejected', title: 'Laporan Ditolak', text: 'Penghuni sudah diberi tahu beserta alasan penolakannya.' },
  assign: { variant: 'processing', title: 'Teknisi Ditugaskan', text: 'Status laporan kini Sedang Dikerjakan dan penghuni menerima notifikasi.' },
  complete: { variant: 'saved', title: 'Tiket Ditutup', text: 'Laporan ditandai selesai diperbaiki dan penghuni menerima notifikasi.' },
} as const;

export function ReportDialogs({ dialog, onClose }: { dialog: ReportDialog; onClose: () => void }) {
  const update = useUpdateLaporanStatus();
  const [done, setDone] = useState<Done | null>(null);

  const send = (kind: Done, payload: UpdateLaporanPayload) => {
    if (!dialog) return;
    update.mutate(
      { id: dialog.report.id, ...payload },
      {
        onSuccess: () => {
          onClose();
          setDone(kind);
        },
        onError: notifyApiError,
      },
    );
  };

  const key = dialog ? `${dialog.kind}-${dialog.report.id}` : 'none';
  const result = done ? RESULT[done] : null;

  return (
    <>
      {dialog?.kind === 'reject' && (
        <RejectReportDialog key={key} report={dialog.report} loading={update.isPending} onClose={onClose} onSubmit={(note) => send('reject', { status: 'ditolak', catatan_penanganan: note })} />
      )}
      {dialog?.kind === 'assign' && (
        <AssignReportDialog
          key={key}
          report={dialog.report}
          loading={update.isPending}
          onClose={onClose}
          onSubmit={(v) => send('assign', { status: 'dalam_proses', nama_teknisi: v.technician, jadwal_perbaikan: v.schedule, prioritas: v.priority, catatan_penanganan: v.note })}
        />
      )}
      {dialog?.kind === 'complete' && (
        <CompleteReportDialog
          key={key}
          report={dialog.report}
          loading={update.isPending}
          onClose={onClose}
          onSubmit={(v) => send('complete', { status: 'selesai', catatan_penanganan: v.note, nama_teknisi: v.technician })}
        />
      )}
      {result && <ResultDialog open onClose={() => setDone(null)} variant={result.variant} title={result.title} description={result.text} />}
    </>
  );
}
