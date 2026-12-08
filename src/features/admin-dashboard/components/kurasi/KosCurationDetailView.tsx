import { useState, type ReactNode } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { AppShell } from '@/features/account';
import { Breadcrumb } from '@/shared/components/layout/Breadcrumb';
import { SafeImage } from '@/shared/components/ui/SafeImage';
import { ResultDialog } from '@/shared/components/feedback/dialogs';
import { PATHS } from '@/shared/config/paths';
import { getErrorMessage, notifyApiError } from '@/shared/utils/error-handler';
import { useAdminKosDetail, useSaveCurationNote, useVerifyKos } from '@/features/admin-dashboard/hooks/useAdminDashboard';
import { toCurationDetail } from '@/features/admin-dashboard/api/curation-detail.mapper';
import { CurationStatusPill } from '@/features/admin-dashboard/components/kurasi/CurationRow';
import { CurationDetailLeft } from '@/features/admin-dashboard/components/kurasi/CurationDetailLeft';
import { CurationDetailRight } from '@/features/admin-dashboard/components/kurasi/CurationDetailRight';
import type { CurationDecision } from '@/features/admin-dashboard/types/admin-curation.type';

const RESULT: Record<CurationDecision, { title: string; text: string; variant: 'secured' | 'saved' }> = {
  terverifikasi: { title: 'Properti Disetujui & Dipublikasikan!', text: 'Listing kos telah aktif dan tampil di katalog HuniYuk.', variant: 'secured' },
  perlu_revisi: { title: 'Permintaan Revisi Terkirim', text: 'Catatan revisi telah dikirim ke pemilik kos untuk diperbaiki.', variant: 'saved' },
  ditolak: { title: 'Pengajuan Ditolak', text: 'Status pengajuan properti kos telah diperbarui.', variant: 'saved' },
};

function Shell({ children }: { children: ReactNode }) {
  return (
    <AppShell>
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">{children}</div>
    </AppShell>
  );
}

export function KosCurationDetailView() {
  const { kosId = '' } = useParams<{ kosId: string }>();
  const navigate = useNavigate();
  const detail = useAdminKosDetail(kosId);
  const verify = useVerifyKos();
  const saveNote = useSaveCurationNote();
  const [noteInput, setNoteInput] = useState<string | null>(null);
  const [noteSaved, setNoteSaved] = useState(false);
  const [done, setDone] = useState<CurationDecision | null>(null);

  const raw = detail.data ?? null;
  const item = raw ? toCurationDetail(raw) : null;
  const note = noteInput ?? item?.note ?? '';

  if (detail.isPending) {
    return (
      <Shell>
        <div className="h-32 animate-pulse rounded-2xl bg-white" />
        <div className="h-80 animate-pulse rounded-2xl bg-white" />
      </Shell>
    );
  }

  if (detail.error || !raw || !item) {
    return (
      <Shell>
        <div className="flex flex-col items-center gap-3 rounded-2xl bg-white p-10 text-center shadow-xs">
          <p className="text-lg font-bold text-ink">{detail.error ? 'Gagal memuat detail properti kos' : 'Data properti kos tidak ditemukan'}</p>
          {detail.error && <p className="text-sm text-muted">{getErrorMessage(detail.error)}</p>}
          <Link to={PATHS.adminKos} className="rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white">
            Kembali ke Daftar Kurasi
          </Link>
        </div>
      </Shell>
    );
  }

  const submitDecision = (decision: CurationDecision) =>
    verify.mutate({ kos: raw, status: decision, catatan: note.trim() }, { onSuccess: () => setDone(decision), onError: notifyApiError });

  const submitNote = () =>
    saveNote.mutate({ id: item.id, catatan: note.trim() }, { onSuccess: () => setNoteSaved(true), onError: notifyApiError });

  const [mainPhoto, ...sidePhotos] = item.photos;

  return (
    <Shell>
      <Breadcrumb items={[{ label: 'Dashboard', to: PATHS.admin }, { label: 'Verifikasi Properti Kos', to: PATHS.adminKos }, { label: `Detail Properti (${item.name})` }]} />

      <div className="flex flex-col gap-4 rounded-2xl bg-white p-5 shadow-xs sm:p-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex max-w-xl flex-col gap-2">
          <h1 className="text-2xl leading-tight font-extrabold text-ink sm:text-[28px]">Detail Properti: {item.name}</h1>
          <CurationStatusPill status={item.status} className="self-start" />
          <p className="text-sm text-body">
            Pengajuan properti oleh <strong className="font-semibold text-ink">{item.owner ?? 'pemilik kos'}</strong> untuk ditinjau sebelum tampil di katalog HuniYuk.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 self-start lg:self-center">
          <button
            type="button"
            disabled={verify.isPending || (item.status === 'revisi' && note.trim() === (item.note ?? ''))}
            onClick={() => submitDecision('perlu_revisi')}
            className="inline-flex items-center gap-2 rounded-xl border border-danger/25 bg-danger-soft px-4 py-2.5 text-sm font-semibold text-danger-ink transition hover:bg-danger/15 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Icon icon="material-symbols:edit-document-outline" className="size-4" aria-hidden="true" />
            {item.status === 'terverifikasi' ? 'Cabut / Minta Revisi' : 'Minta Revisi'}
          </button>
          <button
            type="button"
            disabled={verify.isPending || item.status === 'terverifikasi'}
            onClick={() => submitDecision('terverifikasi')}
            className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-brand/90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Icon icon="material-symbols:check-circle-outline" className="size-4" aria-hidden="true" />
            {item.status === 'terverifikasi' ? 'Sudah Terverifikasi' : 'Setujui & Publikasikan'}
          </button>
        </div>
      </div>

      <section className="grid gap-4 lg:grid-cols-3">
        <div className="relative h-64 overflow-hidden rounded-2xl bg-surface-mid sm:h-80 lg:col-span-2">
          <SafeImage
            src={mainPhoto ?? null}
            alt={item.name}
            className="size-full object-cover"
            fallback={
              <div className="flex size-full flex-col items-center justify-center gap-2 text-muted">
                <Icon icon="material-symbols:image-not-supported-outline" className="size-10" aria-hidden="true" />
                <span className="text-sm">Belum ada foto properti</span>
              </div>
            }
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-5 text-white">
            <div className="mb-2 flex flex-wrap items-center gap-1.5 text-2xs font-semibold">
              {item.type && (
                <span className="rounded-full bg-brand px-2.5 py-0.5">
                  {/^kos(t)?\b/i.test(item.type) ? item.type : `Kos ${item.type}`}
                </span>
              )}
              {item.rooms != null && <span className="rounded-full bg-white px-2.5 py-0.5 text-ink">{item.rooms} Kamar</span>}
              {item.city && <span className="rounded-full bg-white px-2.5 py-0.5 text-ink">{item.city}</span>}
            </div>
            <h2 className="text-lg font-extrabold sm:text-xl">{item.name}</h2>
            {item.description && <p className="mt-0.5 line-clamp-1 text-xs text-white/90">{item.description}</p>}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-1">
          {[0, 1].map((i) => (
            <div key={i} className="h-40 overflow-hidden rounded-2xl bg-surface-mid lg:h-[152px]">
              <SafeImage
                src={sidePhotos[i] ?? null}
                alt={`Foto tambahan ${i + 1} ${item.name}`}
                className="size-full object-cover"
                fallback={<div className="flex size-full items-center justify-center text-xs text-muted">Foto belum tersedia</div>}
              />
            </div>
          ))}
        </div>
      </section>

      <div className="grid items-start gap-6 lg:grid-cols-3">
        <CurationDetailLeft item={item} />
        <CurationDetailRight
          item={item}
          note={note}
          onNoteChange={(v) => {
            setNoteInput(v);
            setNoteSaved(false);
          }}
          onSaveNote={submitNote}
          saving={saveNote.isPending}
          saved={noteSaved}
        />
      </div>

      {done && (
        <ResultDialog
          open
          title={RESULT[done].title}
          description={RESULT[done].text}
          variant={RESULT[done].variant}
          onClose={() => {
            setDone(null);
            navigate(PATHS.adminKos);
          }}
        />
      )}
    </Shell>
  );
}
