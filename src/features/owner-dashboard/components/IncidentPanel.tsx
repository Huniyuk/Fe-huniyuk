import { useState } from 'react';
import { Icon } from '@iconify/react';
import { Card, CardHeader } from '@/shared/components/ui/Card';
import { Badge } from '@/shared/components/ui/Badge';
import { ConfirmDialog, ResultDialog } from '@/shared/components/feedback/dialogs';
import { cn } from '@/shared/utils/cn';
import { ActionButtons } from '@/features/owner-dashboard/components/ActionButtons';
import type { ActionButton, Incident } from '@/features/owner-dashboard/types/owner-dashboard.type';

type DialogState =
  | { kind: 'confirm-reject'; incident: Incident }
  | { kind: 'rejected'; incident: Incident }
  | { kind: 'assigned'; incident: Incident }
  | null;

export function IncidentPanel({ incidents: initial, className }: { incidents: Incident[]; className?: string }) {
  // State lokal sampai endpoint laporan tersedia (lalu ganti useMutation + invalidateQueries).
  const [incidents, setIncidents] = useState(initial);
  const [dialog, setDialog] = useState<DialogState>(null);
  const pending = incidents.filter((i) => !i.done).length;

  const handleAction = (incident: Incident, action: ActionButton) => {
    if (action.intent === 'reject') setDialog({ kind: 'confirm-reject', incident });
    if (action.intent === 'assign') {
      setIncidents((list) =>
        list.map((i) =>
          i.id === incident.id
            ? { ...i, status: { label: 'Teknisi Ditugaskan', tone: 'sage', dot: true }, actions: [{ label: 'Detail Tiket', variant: 'secondary' }] }
            : i,
        ),
      );
      setDialog({ kind: 'assigned', incident });
    }
  };

  const confirmReject = (incident: Incident) => {
    setIncidents((list) => list.filter((i) => i.id !== incident.id));
    setDialog({ kind: 'rejected', incident });
  };

  return (
    <Card
      id="laporan"
      aria-labelledby="laporan-title"
      className={cn('flex scroll-mt-24 flex-col gap-6 rounded-2xl p-5 shadow-none drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)] sm:p-7', className)}
    >
      <CardHeader
        titleId="laporan-title"
        icon="material-symbols:build-circle-outline"
        tone="indigo"
        title="Laporan Kerusakan Terbaru"
        subtitle="Kelola perbaikan fasilitas dan teknisi"
        className="border-b border-surface-mid pb-1.5"
        action={
          <div className="flex items-center gap-3">
            <Badge tone="danger" shape="pill" weight="bold" className="py-0.5">
              {pending} Perlu Tindakan
            </Badge>
            <a href="#" className="text-2xs font-bold tracking-label text-brand hover:underline">
              Lihat Semua (5)
            </a>
          </div>
        }
      />

      {incidents.length === 0 ? (
        <p className="rounded-xl bg-surface-low p-6 text-center text-sm text-muted">Tidak ada laporan kerusakan.</p>
      ) : (
        <ul className="flex flex-col gap-4">
          {incidents.map((i) => (
            <li key={i.id} className={cn('flex flex-col gap-3 rounded-xl bg-surface-low p-4', i.done && 'opacity-90')}>
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-start gap-3">
                  <span className={cn('flex size-10 shrink-0 items-center justify-center rounded-full', i.iconClass)}>
                    <Icon icon={i.icon} className="size-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="flex flex-wrap items-center gap-x-2">
                      <span className="text-sm font-bold tracking-button text-ink">{i.room}</span>
                      <span className="text-2xs font-medium tracking-label text-muted">• {i.tenant}</span>
                    </p>
                    <h3 className={cn('pt-0.5 text-sm', i.done ? 'text-body' : 'font-medium text-ink')}>“{i.title}”</h3>
                  </div>
                </div>
                <span className="shrink-0 text-2xs font-medium tracking-label text-muted">{i.time}</span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-surface-mid pt-2">
                <Badge tone={i.status.tone} dot={i.status.dot} icon={i.status.icon} shape="pill" weight={i.done ? 'semibold' : 'bold'} wrap>
                  {i.status.label}
                </Badge>
                {i.actions && <ActionButtons actions={i.actions} onAction={(a) => handleAction(i, a)} />}
                {i.footnote && <span className="text-2xs font-medium tracking-label text-muted">{i.footnote}</span>}
              </div>
            </li>
          ))}
        </ul>
      )}

      <ConfirmDialog
        open={dialog?.kind === 'confirm-reject'}
        onClose={() => setDialog(null)}
        onConfirm={() => dialog && confirmReject(dialog.incident)}
        title="Tolak laporan kerusakan ini?"
        confirmLabel="Tolak"
        description={
          <>
            Laporan <b className="text-slate-700">“{dialog?.incident.title}”</b> dari {dialog?.incident.room} akan ditolak dan
            dihapus dari daftar tindakan.
          </>
        }
      />
      <ResultDialog
        open={dialog?.kind === 'rejected'}
        onClose={() => setDialog(null)}
        variant="deleted"
        title="Laporan berhasil ditolak!"
        description="Laporan telah dihapus dari daftar dan penghuni akan menerima notifikasi penolakan."
      />
      <ResultDialog
        open={dialog?.kind === 'assigned'}
        onClose={() => setDialog(null)}
        variant="processing"
        title="Pengaduan pemilik kos diproses"
        description={`Laporan kerusakan ${dialog?.incident.room ?? ''} telah ditugaskan ke teknisi tanggap HuniYuk dan segera dikerjakan.`}
      />
    </Card>
  );
}
