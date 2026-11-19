import { useState } from 'react';
import { Icon } from '@iconify/react';
import { Badge } from '@/shared/components/ui/Badge';
import { ConfirmDialog, ResultDialog } from '@/shared/components/feedback/dialogs';
import { cn } from '@/shared/utils/cn';
import { AdminPanel, PanelHeader } from '@/features/admin-dashboard/components/AdminPanel';
import { partnerApplications, partnerCounts } from '@/features/admin-dashboard/data/admin-dashboard.mock';
import type { PartnerApplication, PartnerStatus } from '@/features/admin-dashboard/types/admin-dashboard.type';

type Filter = 'semua' | PartnerStatus;

const TABS: { value: Filter; label: string }[] = [
  { value: 'semua', label: 'Semua' },
  { value: 'menunggu', label: 'Menunggu Verifikasi' },
  { value: 'revisi', label: 'Perlu Revisi Dokumen' },
  { value: 'terverifikasi', label: 'Terverifikasi' },
];

const STATUS_PILL: Record<PartnerStatus, { label: string; className: string }> = {
  menunggu: { label: 'Menunggu Verifikasi', className: 'bg-aqua text-on-aqua' },
  revisi: { label: 'Perlu Revisi Dokumen', className: 'bg-danger-soft text-danger-ink' },
  terverifikasi: { label: 'Terverifikasi', className: 'bg-mint text-on-mint' },
};

const btn = 'rounded-lg px-3 py-2 text-xs leading-4 font-semibold transition';

interface PartnerItemProps {
  p: PartnerApplication;
  onReject: () => void;
  onApprove: () => void;
}

function PartnerItem({ p, onReject, onApprove }: PartnerItemProps) {
  const pill = STATUS_PILL[p.status];
  return (
    <li className="flex flex-col gap-4 rounded-xl bg-surface-low p-4 md:flex-row md:items-center">
      <div className="flex min-w-0 flex-1 gap-4">
        <img src={p.photo} alt={p.name} className="size-20 shrink-0 rounded-lg object-cover" loading="lazy" />
        <div className="flex min-w-0 flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="min-w-0 text-lg leading-6 font-bold break-words text-ink">{p.name}</h3>
            <span className={cn('rounded-full px-2 py-0.5 text-2xs font-semibold tracking-label', pill.className)}>{pill.label}</span>
          </div>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-body">
            <span className="flex items-center gap-1">
              <Icon icon="material-symbols:person-outline" className="size-4" aria-hidden="true" />
              {p.owner}
            </span>
            <span aria-hidden="true">•</span>
            <span className="flex items-center gap-1">
              <Icon icon="material-symbols:location-on-outline" className="size-4" aria-hidden="true" />
              {p.location}
            </span>
            <span aria-hidden="true">•</span>
            <span className="font-medium text-ink">{p.rooms} Kamar</span>
          </p>
          <ul className="flex flex-wrap gap-2 pt-1">
            {p.documents.map((d) => (
              <li key={d.label}>
                <Badge tone={d.ok ? 'neutral' : 'alert'} shape="md" weight={d.ok ? 'medium' : 'semibold'} icon={d.ok ? 'material-symbols:check-circle-outline' : 'material-symbols:warning-outline'}>
                  {d.label}
                </Badge>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="flex shrink-0 flex-wrap gap-2">
        {p.status === 'revisi' ? (
          <>
            <button type="button" className={cn(btn, 'bg-surface-high text-ink hover:bg-surface-highest')}>
              Detail Pengajuan
            </button>
            <button type="button" className={cn(btn, 'flex items-center gap-1.5 bg-white text-brand hover:bg-surface-mid')}>
              <Icon icon="material-symbols:chat-outline" className="size-4" aria-hidden="true" />
              Hubungi Owner
            </button>
          </>
        ) : (
          <>
            <button type="button" onClick={onReject} className={cn(btn, 'bg-surface-high text-body hover:bg-surface-highest')}>
              Tolak / Revisi
            </button>
            <button type="button" onClick={onApprove} className={cn(btn, 'bg-brand text-white hover:brightness-110')}>
              Verifikasi &amp; Setujui
            </button>
          </>
        )}
      </div>
    </li>
  );
}

export function PartnerPanel() {
  const [filter, setFilter] = useState<Filter>('semua');
  // State lokal sampai endpoint verifikasi mitra tersedia.
  const [applications, setApplications] = useState(partnerApplications);
  const [dialog, setDialog] = useState<{ kind: 'confirm-reject' | 'rejected' | 'approved'; partner: PartnerApplication } | null>(null);
  const visible = filter === 'semua' ? applications : applications.filter((p) => p.status === filter);

  const removePartner = (partner: PartnerApplication, kind: 'rejected' | 'approved') => {
    setApplications((list) => list.filter((p) => p.id !== partner.id));
    setDialog({ kind, partner });
  };

  return (
    <AdminPanel id="kemitraan">
      <PanelHeader
        id="kemitraan-title"
        icon="material-symbols:verified-user-outline"
        title="Manajemen Kemitraan & Verifikasi Mitra Kos Baru"
        subtitle="Verifikasi kelayakan properti, sertifikat legalitas, dan kesesuaian unit kos."
        action={
          <a href="#" className="flex items-center gap-1 text-xs font-semibold text-brand hover:underline">
            Semua Mitra
            <Icon icon="material-symbols:arrow-forward" className="size-4" aria-hidden="true" />
          </a>
        }
      />

      <div role="tablist" aria-label="Filter status mitra" className="flex flex-wrap gap-2">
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
            {t.label} ({partnerCounts[t.value]})
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="rounded-xl bg-surface-low p-6 text-center text-sm text-muted">Tidak ada pengajuan pada status ini.</p>
      ) : (
        <ul className="flex flex-col gap-3">
          {visible.map((p) => (
            <PartnerItem
              key={p.id}
              p={p}
              onReject={() => setDialog({ kind: 'confirm-reject', partner: p })}
              onApprove={() => removePartner(p, 'approved')}
            />
          ))}
        </ul>
      )}

      <a href="#" className="flex w-fit items-center gap-1.5 text-sm font-bold text-brand hover:underline">
        Buka Manajemen Kemitraan Selengkapnya
        <Icon icon="material-symbols:arrow-forward" className="size-4" aria-hidden="true" />
      </a>

      <ConfirmDialog
        open={dialog?.kind === 'confirm-reject'}
        onClose={() => setDialog(null)}
        onConfirm={() => dialog && removePartner(dialog.partner, 'rejected')}
        title="Tolak pengajuan mitra ini?"
        confirmLabel="Tolak"
        description={
          <>
            Pengajuan <b className="text-slate-700">{dialog?.partner.name}</b> akan dikembalikan ke pemilik untuk direvisi dan
            dihapus dari antrean verifikasi.
          </>
        }
      />
      <ResultDialog
        open={dialog?.kind === 'rejected'}
        onClose={() => setDialog(null)}
        variant="deleted"
        title="Pengajuan berhasil ditolak!"
        description="Pemilik kos akan menerima notifikasi untuk merevisi dokumen pengajuannya."
      />
      <ResultDialog
        open={dialog?.kind === 'approved'}
        onClose={() => setDialog(null)}
        variant="secured"
        title="Mitra berhasil diverifikasi!"
        description={`${dialog?.partner.name ?? 'Kos'} kini aktif dan tampil di katalog HuniYuk dengan label Terverifikasi.`}
      />
    </AdminPanel>
  );
}
