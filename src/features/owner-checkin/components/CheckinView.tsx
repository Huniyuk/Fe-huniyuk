import { useState } from 'react';
import { Icon } from '@iconify/react';
import { toast } from 'sonner';
import { AppShell } from '@/features/account';
import { Breadcrumb } from '@/shared/components/layout/Breadcrumb';
import { WelcomeBanner } from '@/shared/components/layout/WelcomeBanner';
import { MotionGroup } from '@/shared/components/motion/MotionGroup';
import { MotionItem } from '@/shared/components/motion/MotionItem';
import { PATHS } from '@/shared/config/paths';
import { cn } from '@/shared/utils/cn';
import { getErrorMessage } from '@/shared/utils/error-handler';
import { useCheckin, useDecideMovement } from '@/features/owner-checkin/hooks/useCheckin';
import { MovementCard } from '@/features/owner-checkin/components/MovementCard';
import { RejectMovementDialog } from '@/features/owner-checkin/components/RejectMovementDialog';
import { ApproveReservationDialog } from '@/features/owner-reservations/components/ApproveReservationDialog';
import type { MovementRequest, MovementTab } from '@/features/owner-checkin/types/checkin.type';

const TABS: { value: MovementTab; label: string }[] = [
  { value: 'semua', label: 'Semua Permohonan' },
  { value: 'checkin', label: 'Permohonan Check-in' },
  { value: 'checkout', label: 'Jadwal Check-out' },
  { value: 'riwayat', label: 'Riwayat & Log Selesai' },
];

function Group({ title, badge, items, busyId, onDecide }: { title: string; badge: string; items: MovementRequest[]; busyId: string | null; onDecide: (m: MovementRequest, ok: boolean) => void }) {
  if (items.length === 0) return null;
  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <h2 className="text-lg font-bold text-ink">{title}</h2>
        <span className="rounded-full bg-aqua/60 px-2.5 py-0.5 text-2xs font-semibold text-on-aqua">{badge}</span>
      </div>
      <MotionGroup className="grid gap-4 xl:grid-cols-2">
        {items.map((m, i) => (
          <MotionItem key={m.id} index={i}>
            <MovementCard m={m} busy={busyId === m.id} onApprove={() => onDecide(m, true)} onReject={() => onDecide(m, false)} />
          </MotionItem>
        ))}
      </MotionGroup>
    </section>
  );
}

export function CheckinView() {
  const c = useCheckin();
  const decide = useDecideMovement();
  const [rejecting, setRejecting] = useState<MovementRequest | null>(null);
  const [approving, setApproving] = useState<MovementRequest | null>(null);

  const run = (m: MovementRequest, ok: boolean, alasan?: string) =>
    decide.mutate(
      { id: m.reservationId, state: ok ? 'disetujui' : 'ditolak', alasan },
      {
        onSuccess: () => {
          setRejecting(null);
          toast.success(`Check-in ${m.tenant} ${ok ? 'disetujui' : 'ditolak'}.`);
        },
        onError: (e) => toast.error(getErrorMessage(e)),
      },
    );
  const onDecide = (m: MovementRequest, ok: boolean) => (ok ? setApproving(m) : setRejecting(m));
  const busyId = decide.isPending ? `in-${decide.variables?.id ?? ''}` : null;
  const empty = !c.query.isPending && !c.query.isError && c.checkins.length + c.checkouts.length === 0;

  return (
    <AppShell>
      <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <div className="flex flex-col gap-3">
          <Breadcrumb items={[{ label: 'Dashboard', to: PATHS.owner }, { label: 'Operasional & Tamu' }, { label: 'Persetujuan Check-in & Check-out' }]} />
          <WelcomeBanner
            title="Pusat Persetujuan Check-in & Check-out"
            description="Setujui atau tolak pengajuan sewa yang masuk, lalu pantau jadwal check-out penghuni dalam 30 hari ke depan."
          />
        </div>

        <div className="flex flex-col gap-3 rounded-2xl bg-white p-3 shadow-xs sm:p-4 lg:flex-row lg:items-center">
          <div role="tablist" aria-label="Jenis permohonan" className="flex flex-1 gap-1 overflow-x-auto">
            {TABS.map((t) => (
              <button key={t.value} type="button" role="tab" aria-selected={c.tab === t.value} onClick={() => c.setTab(t.value)} className={cn('flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-semibold whitespace-nowrap transition', c.tab === t.value ? 'bg-brand text-white' : 'text-body hover:bg-surface-low')}>
                {t.label}
                <span className={cn('min-w-5 rounded-full px-1.5 text-center text-2xs leading-5', c.tab === t.value ? 'bg-white/20' : 'bg-surface-mid')}>{c.counts[t.value]}</span>
              </button>
            ))}
          </div>
          <label className="relative lg:w-72">
            <span className="sr-only">Cari permohonan</span>
            <Icon icon="material-symbols:search" className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-muted" aria-hidden="true" />
            <input type="search" value={c.search} onChange={(e) => c.setSearch(e.target.value)} placeholder="Cari nama penyewa, kamar, atau kos..." className="w-full rounded-xl bg-surface-low py-2.5 pr-4 pl-11 text-sm outline-none placeholder:text-muted focus:ring-2 focus:ring-brand/30" />
          </label>
        </div>

        {c.query.isPending && <div role="status" aria-label="Memuat permohonan" className="h-64 animate-pulse rounded-2xl bg-white" />}
        {empty && <p className="rounded-2xl bg-white p-10 text-center text-sm text-muted">Tidak ada permohonan pada tab ini.</p>}
        <Group title={c.tab === 'riwayat' ? 'Riwayat Check-in' : 'Menunggu Verifikasi & Persetujuan Check-in'} badge={`${c.checkins.length} ${c.tab === 'riwayat' ? 'Selesai' : 'Antrean Aktif'}`} items={c.checkins} busyId={busyId} onDecide={onDecide} />
        <Group title={c.tab === 'riwayat' ? 'Riwayat Check-out' : 'Jadwal Check-out 30 Hari ke Depan'} badge={`${c.checkouts.length} ${c.tab === 'riwayat' ? 'Selesai' : 'Terjadwal'}`} items={c.checkouts} busyId={busyId} onDecide={onDecide} />
        {c.query.isError && <p className="rounded-2xl bg-white p-10 text-center text-sm text-danger">{getErrorMessage(c.query.error)}</p>}
      </div>

      {approving && (
        <ApproveReservationDialog
          target={{ id: approving.reservationId, kostId: approving.kostId, kamarId: approving.kamarId, tenantName: approving.tenant, kosName: approving.kosName }}
          onClose={() => setApproving(null)}
        />
      )}
      {rejecting && <RejectMovementDialog item={rejecting} loading={decide.isPending} onClose={() => setRejecting(null)} onConfirm={(reason) => run(rejecting, false, reason)} />}
    </AppShell>
  );
}
