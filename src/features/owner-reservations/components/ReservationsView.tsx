import { useState } from 'react';
import { Icon } from '@iconify/react';
import { toast } from 'sonner';
import { AppShell } from '@/features/account';
import { ConfirmDialog } from '@/shared/components/feedback/dialogs';
import { MotionGroup } from '@/shared/components/motion/MotionGroup';
import { MotionItem } from '@/shared/components/motion/MotionItem';
import { cn } from '@/shared/utils/cn';
import { getErrorMessage } from '@/shared/utils/error-handler';
import { useDecideReservation, useReservations } from '@/features/owner-reservations/hooks/useReservations';
import { ReservationCard } from '@/features/owner-reservations/components/ReservationCard';
import { ApproveReservationDialog } from '@/features/owner-reservations/components/ApproveReservationDialog';
import { ReservationDetailDialog } from '@/features/owner-reservations/components/ReservationDetailDialog';
import type { ReservationItem, ReservationTab } from '@/features/owner-reservations/types/reservations.type';

const TABS: { value: ReservationTab; label: string }[] = [
  { value: 'semua', label: 'Semua Pengajuan' },
  { value: 'menunggu', label: 'Menunggu Konfirmasi' },
  { value: 'disetujui', label: 'Disetujui' },
  { value: 'ditolak', label: 'Ditolak' },
];

export function ReservationsView() {
  const { isPending, isError, items, counts, tab, setTab, search, setSearch } = useReservations();
  const decide = useDecideReservation();
  const [rejecting, setRejecting] = useState<ReservationItem | null>(null);
  const [alasanPenolakan, setAlasanPenolakan] = useState('');

  const [approving, setApproving] = useState<ReservationItem | null>(null);
  const [detail, setDetail] = useState<ReservationItem | null>(null);

  const reject = (item: ReservationItem, reason: string) => {
    if (!reason.trim()) return void toast.error('Alasan penolakan wajib diisi.');
    decide.mutate(
      { id: item.id, state: 'ditolak', alasanPenolakan: reason.trim() },
      {
        onSuccess: () => {
          setRejecting(null);
          setAlasanPenolakan('');
          toast.success(`Reservasi ${item.tenantName} ditolak.`);
        },
        onError: (err) => toast.error(getErrorMessage(err)),
      },
    );
  };

  const busyId = decide.isPending ? (decide.variables?.id ?? null) : null;

  return (
    <AppShell>
      <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <section className="flex flex-col gap-6 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-2xs sm:p-7">
          <div className="flex flex-col justify-between gap-4 xl:flex-row xl:items-center">
            <div className="flex items-start gap-3.5">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-brand">
                <Icon icon="material-symbols:person-check-outline-rounded" className="size-5" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="text-lg font-extrabold text-ink sm:text-xl">
                    Daftar Reservasi Menunggu Persetujuan
                  </h1>
                  {counts.menunggu > 0 && (
                    <span className="rounded-full bg-red-50 px-2.5 py-0.5 text-2xs font-bold text-red-600">
                      {counts.menunggu} Baru
                    </span>
                  )}
                </div>
                <p className="text-xs text-muted">
                  Konfirmasi sebelum batas kedaluwarsa sistem 24 jam agar slot kamar tetap terkelola rapi.
                </p>
              </div>
            </div>

            <div role="tablist" aria-label="Filter status reservasi" className="flex flex-wrap items-center gap-2">
              {TABS.map((t) => {
                const active = tab === t.value;
                const isPendingTab = t.value === 'menunggu';
                return (
                  <button
                    key={t.value}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setTab(t.value)}
                    className={cn(
                      'rounded-full border px-3.5 py-1.5 text-xs font-semibold transition',
                      active
                        ? 'border-brand bg-brand text-white shadow-2xs'
                        : isPendingTab
                          ? 'border-red-200 bg-red-50/80 text-red-600 hover:bg-red-100/70'
                          : 'border-slate-200 bg-white text-body hover:bg-slate-50',
                    )}
                  >
                    {t.label} ({counts[t.value]})
                  </button>
                );
              })}
            </div>
          </div>

          <label className="relative max-w-md">
            <span className="sr-only">Cari reservasi</span>
            <Icon
              icon="material-symbols:search"
              className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nama calon penghuni, kos, nomor WA, atau catatan..."
              className="w-full rounded-xl border border-slate-200 bg-surface-low py-2.5 pr-4 pl-10 text-sm text-ink outline-none placeholder:text-muted focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/20"
            />
          </label>

          {isPending ? (
            <div role="status" aria-label="Memuat reservasi" className="flex flex-col gap-4">
              <div className="h-52 animate-pulse rounded-2xl bg-slate-100" />
              <div className="h-52 animate-pulse rounded-2xl bg-slate-100" />
            </div>
          ) : isError ? (
            <div className="rounded-2xl border border-red-200 bg-red-50/60 py-10 text-center text-sm text-red-700">
              Gagal memuat data reservasi. Pastikan server backend aktif dan Anda login sebagai Owner.
            </div>
          ) : items.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-200 py-12 text-center text-sm text-muted">
              Tidak ada pengajuan reservasi pada kategori ini.
            </div>
          ) : (
            <MotionGroup className="flex flex-col gap-4">
              {items.map((item, idx) => (
                <MotionItem key={item.id} index={idx}>
                  <ReservationCard
                    item={item}
                    busy={busyId === item.id}
                    onDetail={() => setDetail(item)}
                    onApprove={() => setApproving(item)}
                    onReject={() => {
                      setAlasanPenolakan('');
                      setRejecting(item);
                    }}
                  />
                </MotionItem>
              ))}
            </MotionGroup>
          )}
        </section>

        {counts.menunggu > 0 && (
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-sky-200/80 bg-sky-50/70 p-4 sm:flex-row sm:items-center sm:px-6">
            <div className="flex items-center gap-3.5">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand text-white">
                <Icon icon="material-symbols:notifications-active-outline" className="size-5" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-[10px] font-bold tracking-wider text-brand uppercase">
                  PEMBERITAHUAN RESERVASI
                </span>
                <p className="text-xs text-ink sm:text-sm">
                  <strong className="font-bold">{counts.menunggu} Calon penghuni</strong> menunggu konfirmasi Anda dalam
                  24 jam sebelum slot kamar dirilis kembali secara otomatis.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setTab('menunggu')}
              className="inline-flex shrink-0 items-center justify-center gap-1 rounded-xl bg-brand px-4 py-2.5 text-xs font-semibold text-white transition hover:brightness-110"
            >
              Tinjau Semua
              <Icon icon="material-symbols:chevron-right-rounded" className="size-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      <ConfirmDialog
        open={Boolean(rejecting)}
        onClose={() => {
          setRejecting(null);
          setAlasanPenolakan('');
        }}
        onConfirm={() => rejecting && reject(rejecting, alasanPenolakan)}
        loading={decide.isPending}
        title="Tolak pengajuan reservasi?"
        confirmLabel="Tolak Reservasi"
        description={
          rejecting ? (
            <div className="flex flex-col gap-3">
              <p>
                Pengajuan reservasi dari <strong>{rejecting.tenantName}</strong> untuk{' '}
                <strong>{rejecting.roomName}</strong> akan ditolak.
              </p>
              <label className="flex flex-col gap-1 text-left">
                <span className="text-xs font-semibold text-ink">Alasan penolakan (wajib, dikirim ke penyewa)</span>
                <input
                  type="text"
                  value={alasanPenolakan}
                  onChange={(e) => setAlasanPenolakan(e.target.value)}
                  placeholder="Contoh: Kamar sedang dalam perbaikan"
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-ink outline-none focus:border-brand"
                />
              </label>
            </div>
          ) : (
            ''
          )
        }
      />
      {approving && (
        <ApproveReservationDialog target={approving} onClose={() => setApproving(null)} />
      )}
      <ReservationDetailDialog item={detail} onClose={() => setDetail(null)} />
    </AppShell>
  );
}