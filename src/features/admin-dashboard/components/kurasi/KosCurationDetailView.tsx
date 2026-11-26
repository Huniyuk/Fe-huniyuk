import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { AppShell } from '@/features/account';
import { Breadcrumb } from '@/shared/components/layout/Breadcrumb';
import { SafeImage } from '@/shared/components/ui/SafeImage';
import { ResultDialog } from '@/shared/components/feedback/dialogs';
import { PATHS } from '@/shared/config/paths';
import { resolveAssetUrl } from '@/shared/utils/asset-url';
import { getErrorMessage, notifyApiError } from '@/shared/utils/error-handler';
import { useKosCuration } from '@/features/admin-dashboard/hooks/useKosCuration';
import { useVerifyKos } from '@/features/admin-dashboard/hooks/useAdminDashboard';
import { CurationStatusPill } from '@/features/admin-dashboard/components/kurasi/CurationRow';
import { CurationDetailLeft, type KosDetailViewModel } from '@/features/admin-dashboard/components/kurasi/CurationDetailLeft';
import { CurationDetailRight } from '@/features/admin-dashboard/components/kurasi/CurationDetailRight';
import type { AdminKosApi } from '@/features/admin-dashboard/types/admin-api.type';
import type { CurationDecision } from '@/features/admin-dashboard/types/admin-curation.type';

const RESULT: Record<CurationDecision, { title: string; text: string; variant: 'secured' | 'saved' }> = {
  terverifikasi: { title: 'Properti Disetujui & Dipublikasikan!', text: 'Listing kos telah aktif dan tampil di katalog HuniYuk.', variant: 'secured' },
  perlu_revisi: { title: 'Permintaan Revisi Terkirim', text: 'Catatan revisi telah dikirim ke pemilik kos untuk diperbaiki.', variant: 'saved' },
  ditolak: { title: 'Pengajuan Ditolak', text: 'Status pengajuan properti kos telah diperbarui.', variant: 'saved' },
};

const FALLBACK_PHOTOS = {
  main: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80',
  room: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80',
  kitchen: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=800&q=80',
};

function mapDetail(k: AdminKosApi): KosDetailViewModel {
  const rawStatus = (k.status_verifikasi ?? '').toLowerCase();
  const status = rawStatus === 'terverifikasi' ? 'terverifikasi' : rawStatus === 'perlu_revisi' ? 'revisi' : rawStatus === 'ditolak' ? 'ditolak' : 'menunggu';
  const rawFac = k.fasilitas?.nama_fasilitas;
  const parsedFac = Array.isArray(rawFac) ? rawFac : typeof rawFac === 'string' ? rawFac.split(',').map((s) => s.trim()) : [];
  const facilities = parsedFac.filter((f) => Boolean(f) && !/belum ada fasilitas/i.test(f));
  const address = k.alamat || 'Jl. Senopati Dalam No. 12, Kebayoran Baru, Jakarta Selatan';

  return {
    id: String(k.id),
    name: k.nama_kost || 'Properti Kos',
    type: k.kategori?.nama_kategori || 'Campur',
    rooms: k.jumlah_kamar ?? 16,
    address,
    city: address.split(',').slice(-2).join(', ').trim() || 'Jakarta Selatan',
    owner: k.owner?.nama || 'Bambang Sudiro, S.E.',
    ownerNote: 'Mitra Baru HuniYuk (Listing Perdana)',
    photo: k.foto_kost ? (resolveAssetUrl(k.foto_kost) ?? null) : null,
    description: k.deskripsi || 'Fasad arsitektur tropis kontemporer dengan ventilasi alami maksimal & carport tertata.',
    facilities,
    status,
    note: k.catatan_admin,
  };
}

export function KosCurationDetailView() {
  const { kosId = '' } = useParams<{ kosId: string }>();
  const navigate = useNavigate();
  const c = useKosCuration();
  const verify = useVerifyKos();

  const rawKos = c.raw.find((item) => String(item.id) === String(kosId));
  const item = rawKos ? mapDetail(rawKos) : null;

  const [noteInput, setNoteInput] = useState<string | null>(null);
  const [done, setDone] = useState<CurationDecision | null>(null);

  const currentNote = noteInput ?? item?.note ?? 'Dokumen SHM terverifikasi sah dan nama sesuai KTP pemilik. Foto kamar memenuhi standar pencahayaan HuniYuk.';

  const submitDecision = (decision: CurationDecision) => {
    if (!rawKos) return;
    verify.mutate({ kos: rawKos, status: decision, catatan: currentNote.trim() }, { onSuccess: () => setDone(decision), onError: notifyApiError });
  };

  if (c.query.isPending) {
    return (
      <AppShell>
        <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
          <div className="h-32 animate-pulse rounded-2xl bg-white" />
          <div className="h-80 animate-pulse rounded-2xl bg-white" />
        </div>
      </AppShell>
    );
  }

  if (c.query.error || !item) {
    return (
      <AppShell>
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-3 rounded-2xl bg-white p-10 text-center shadow-xs">
            <p className="text-lg font-bold text-ink">{c.query.error ? 'Gagal memuat detail properti kos' : 'Data properti kos tidak ditemukan'}</p>
            {c.query.error && <p className="text-sm text-muted">{getErrorMessage(c.query.error)}</p>}
            <Link to={PATHS.adminKos} className="rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white">
              Kembali ke Daftar Kurasi
            </Link>
          </div>
        </div>
      </AppShell>
    );
  }

  const shortReg = item.id.replace(/[^a-zA-Z0-9]/g, '').slice(-3).toUpperCase().padStart(3, '0');
  const mainPhoto = item.photo || FALLBACK_PHOTOS.main;

  return (
    <AppShell>
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Breadcrumb items={[{ label: 'Dashboard', to: PATHS.admin }, { label: 'Verifikasi Properti Kos', to: PATHS.adminKos }, { label: `Detail Properti (${item.name})` }]} />
          <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-mid px-3 py-1 text-2xs font-medium text-body">
            <span className="size-1.5 rounded-full bg-brand" aria-hidden="true" />
            ID Registrasi: <strong className="font-bold text-ink">#REG-KOS-{new Date().getFullYear()}-{shortReg}</strong>
          </span>
        </div>

        <div className="flex flex-col gap-4 rounded-2xl bg-white p-5 shadow-xs sm:p-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex max-w-xl flex-col gap-2">
            <h1 className="text-2xl font-extrabold leading-tight text-ink sm:text-[28px]">Detail Properti: {item.name}</h1>
            <div className="flex flex-wrap items-center gap-2">
              <CurationStatusPill status={item.status} />
              <span className="rounded-full bg-surface-mid px-2.5 py-0.5 text-2xs font-semibold text-body">Mitra Baru</span>
            </div>
            <p className="text-sm text-body">
              Data lengkap pengajuan properti oleh <strong className="font-semibold text-ink">{item.owner}</strong> yang telah masuk ke antrean kurasi HuniYuk untuk peninjauan legalitas &amp; fisik.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start lg:self-center">
            <button
              type="button"
              disabled={verify.isPending}
              onClick={() => submitDecision('perlu_revisi')}
              className="inline-flex items-center gap-2 rounded-xl border border-danger/25 bg-danger-soft px-4 py-2.5 text-sm font-semibold text-danger-ink transition hover:bg-danger/15 disabled:opacity-50"
            >
              <Icon icon="material-symbols:edit-document-outline" className="size-4" />
              Minta Revisi
            </button>
            <button
              type="button"
              disabled={verify.isPending}
              onClick={() => submitDecision('terverifikasi')}
              className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-brand/90 disabled:opacity-50"
            >
              <Icon icon="material-symbols:check-circle-outline" className="size-4" />
              Setujui &amp; Publikasikan
            </button>
          </div>
        </div>

        <section className="grid gap-4 lg:grid-cols-3">
          <div className="relative h-64 overflow-hidden rounded-2xl bg-surface-mid sm:h-80 lg:col-span-2 lg:h-85">
            <SafeImage src={mainPhoto} alt={item.name} className="size-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-5 text-white">
              <div className="mb-2 flex flex-wrap items-center gap-1.5 text-2xs font-semibold">
                <span className="inline-flex items-center gap-1 rounded-full bg-brand px-2.5 py-0.5 text-white">
                  <Icon icon="material-symbols:groups-outline" className="size-3.5" />
                  Kos {item.type}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-ink">
                  <Icon icon="material-symbols:door-front-outline" className="size-3.5 text-brand" />
                  {item.rooms} Pintu Kamar (2 Lantai)
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-ink">
                  <Icon icon="material-symbols:location-on" className="size-3.5 text-brand" />
                  {item.city}
                </span>
              </div>
              <h2 className="text-lg font-extrabold sm:text-xl">{item.name}</h2>
              <p className="mt-0.5 line-clamp-1 text-xs text-white/90">{item.description}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-1">
            {[
              { label: 'Kamar Standar AC (Lt 1)', src: FALLBACK_PHOTOS.room, icon: 'material-symbols:bed-outline' },
              { label: 'Dapur & Area Komunal', src: FALLBACK_PHOTOS.kitchen, icon: 'material-symbols:countertops-outline' },
            ].map((side) => (
              <div key={side.label} className="relative h-40 overflow-hidden rounded-2xl bg-surface-mid lg:h-[162px]">
                <SafeImage src={side.src} alt={side.label} className="size-full object-cover" />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/75 to-transparent px-3.5 py-2.5 text-xs font-semibold text-white">
                  <span>{side.label}</span>
                  <Icon icon={side.icon} className="size-4 opacity-90" />
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="grid items-start gap-6 lg:grid-cols-3">
          <CurationDetailLeft item={item} />
          <CurationDetailRight facilities={item.facilities} note={currentNote} onNoteChange={setNoteInput} />
        </div>
      </div>

      {done && (
        <ResultDialog
          open={Boolean(done)}
          title={RESULT[done].title}
          description={RESULT[done].text}
          variant={RESULT[done].variant}
          onClose={() => {
            setDone(null);
            navigate(PATHS.adminKos);
          }}
        />
      )}
    </AppShell>
  );
}