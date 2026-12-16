import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PATHS } from '@/shared/config/paths';
import { ConfirmDialog, ResultDialog } from '@/shared/components/feedback/dialogs';
import { cn } from '@/shared/utils/cn';
import { getErrorMessage, notifyApiError } from '@/shared/utils/error-handler';
import { AdminPanel, PanelHeader } from '@/features/admin-dashboard/components/AdminPanel';
import { PartnerItem } from '@/features/admin-dashboard/components/PartnerItem';
import { partnerCounts } from '@/features/admin-dashboard/api/admin.mapper';
import { useAdminKos, useVerifyKos } from '@/features/admin-dashboard/hooks/useAdminDashboard';
import type { PartnerApplication, PartnerStatus } from '@/features/admin-dashboard/types/admin-dashboard.type';
import { MotionGroup } from '@/shared/components/motion/MotionGroup';

type Filter = 'semua' | PartnerStatus;

const TABS: { value: Filter; label: string }[] = [
  { value: 'semua', label: 'Semua' },
  { value: 'menunggu', label: 'Menunggu Verifikasi' },
  { value: 'revisi', label: 'Ditolak / Perlu Revisi' },
  { value: 'terverifikasi', label: 'Terverifikasi' },
];

const REJECT_NOTE = 'Data kos perlu dilengkapi atau direvisi oleh pemilik sebelum diverifikasi.';
const APPROVE_NOTE = 'Data kos telah diverifikasi dan disetujui.';

export function PartnerPanel() {
  const [filter, setFilter] = useState<Filter>('menunggu');
  const [dialog, setDialog] = useState<{ kind: 'confirm-reject' | 'rejected' | 'approved'; partner: PartnerApplication } | null>(null);
  const { data, isPending, isError, error, refetch } = useAdminKos();
  const verify = useVerifyKos();

  const partners = data?.partners ?? [];
  const counts = partnerCounts(partners);
  const visible = filter === 'semua' ? partners : partners.filter((p) => p.status === filter);

  const decide = (partner: PartnerApplication, approve: boolean) => {
    const kos = data?.raw.find((k) => k.id === partner.id);
    if (!kos) return;
    verify.mutate(
      { kos, status: approve ? 'terverifikasi' : 'ditolak', catatan: approve ? APPROVE_NOTE : REJECT_NOTE },
      {
        onSuccess: () => setDialog({ kind: approve ? 'approved' : 'rejected', partner }),
        onError: (e) => {
          setDialog(null);
          notifyApiError(e);
        },
      },
    );
  };

  let body;
  if (isPending) {
    body = <div role="status" aria-label="Memuat pengajuan" className="h-40 animate-pulse rounded-xl bg-surface-low" />;
  } else if (isError) {
    body = (
      <div className="flex flex-col items-center gap-2 rounded-xl bg-surface-low p-6 text-center">
        <p className="text-sm font-semibold text-ink">Gagal memuat data kos</p>
        <p className="text-2xs text-muted">{getErrorMessage(error)}</p>
        <button type="button" onClick={() => void refetch()} className="text-sm font-semibold text-brand hover:underline">
          Coba Lagi
        </button>
      </div>
    );
  } else if (visible.length === 0) {
    body = <p className="rounded-xl bg-surface-low p-6 text-center text-sm text-muted">Tidak ada kos pada status ini.</p>;
  } else {
    body = (
      <MotionGroup as="ul" className="flex flex-col gap-3">
        {visible.map((p, i) => (
          <PartnerItem
            key={p.id}
            index={i}
            p={p}
            busy={verify.isPending}
            onReject={() => setDialog({ kind: 'confirm-reject', partner: p })}
            onApprove={() => decide(p, true)}
          />
        ))}
      </MotionGroup>
    );
  }

  return (
    <AdminPanel id="kemitraan">
      <PanelHeader
        id="kemitraan-title"
        icon="material-symbols:verified-user-outline"
        title="Manajemen Kemitraan & Verifikasi Kos"
        subtitle="Periksa kelengkapan data kos sebelum tampil di katalog publik."
        action={
          <Link to={PATHS.adminKos} className="text-sm font-semibold text-brand hover:underline">
            Buka Halaman Kurasi
          </Link>
        }
      />

      <div role="tablist" aria-label="Filter status kos" className="flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button
            key={t.value}
            type="button"
            role="tab"
            aria-selected={filter === t.value}
            onClick={() => setFilter(t.value)}
            className={cn(
              'rounded-full px-3 py-1.5 text-xs leading-4 font-semibold transition',
              filter === t.value
                ? 'bg-brand text-white'
                : t.value === 'revisi'
                  ? 'bg-danger-soft text-danger-ink hover:brightness-95'
                  : 'bg-surface-mid text-ink hover:bg-surface-high',
            )}
          >
            {t.label} ({counts[t.value]})
          </button>
        ))}
      </div>

      {body}

      <ConfirmDialog
        open={dialog?.kind === 'confirm-reject'}
        onClose={() => setDialog(null)}
        onConfirm={() => dialog && decide(dialog.partner, false)}
        loading={verify.isPending}
        title="Tolak / cabut verifikasi kos ini?"
        confirmLabel="Tolak"
        description={
          <>
            <b className="text-slate-700">{dialog?.partner.name}</b> akan berstatus ditolak dan tidak tampil di katalog publik sampai diverifikasi ulang.
          </>
        }
      />
      <ResultDialog
        open={dialog?.kind === 'rejected'}
        onClose={() => setDialog(null)}
        variant="rejected"
        title="Kos berhasil ditolak!"
        description="Status verifikasi diperbarui dan kos disembunyikan dari katalog."
      />
      <ResultDialog
        open={dialog?.kind === 'approved'}
        onClose={() => setDialog(null)}
        variant="secured"
        title="Kos berhasil diverifikasi!"
        description={`${dialog?.partner.name ?? 'Kos'} kini tampil di katalog HuniYuk dengan label Terverifikasi.`}
      />
    </AdminPanel>
  );
}
