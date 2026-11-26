import { useState } from 'react';
import { Icon } from '@iconify/react';
import { SafeImage } from '@/shared/components/ui/SafeImage';

export interface KosDetailViewModel {
  id: string;
  name: string;
  type: string;
  rooms: number;
  address: string;
  city: string;
  owner: string;
  ownerNote: string;
  photo: string | null;
  description: string;
  facilities: string[];
  status: 'menunggu' | 'terverifikasi' | 'revisi' | 'ditolak';
  note: string | null;
}

const PHYSICAL_PROOFS = [
  { cap: '1. Fasad Depan & Carport', src: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=600&q=80' },
  { cap: '2. Kamar Mandi Dalam & Kasur', src: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=600&q=80' },
  { cap: '3. Koridor & Keamanan Gedung', src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80' },
];

const MAP_PREVIEW_IMG = 'https://static-maps.yandex.ru/1.x/?lang=en_US&ll=106.809583,-6.230782&z=12&l=map&size=650,240';

export function CurationDetailLeft({ item }: { item: KosDetailViewModel }) {
  const [revealKtp, setRevealKtp] = useState(false);
  const slugEmail = item.owner.toLowerCase().replace(/[^a-z0-9]+/g, '.').replace(/^\.|\.$/g, '') || 'pemilik';
  const residentTypeLabel = /campur/i.test(item.type) ? 'Campur (Putra & Putri)' : item.type;

  return (
    <div className="flex flex-col gap-6 lg:col-span-2">
      <section className="flex flex-col gap-4 rounded-2xl bg-white p-5 shadow-xs sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="flex items-start gap-3">
            <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-aqua text-xs font-bold text-brand">1</span>
            <div>
              <h2 className="text-base font-bold text-ink sm:text-lg">Data Identitas Pemilik Kos (Owner)</h2>
              <p className="text-xs text-muted">Informasi legal kontak pemilik dan pengelola operasional kos.</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-mint-bright/50 px-2.5 py-1 text-2xs font-semibold text-on-mint">
            <Icon icon="material-symbols:verified" className="size-3.5" />
            Terverifikasi Akun
          </span>
        </div>

        <div className="grid gap-4 rounded-xl bg-surface-low p-4 sm:grid-cols-2">
          <InfoField label="Nama Lengkap (Sesuai KTP)" icon="material-symbols:person-outline" value={item.owner} />
          <InfoField label="Status Pengajuan" value={item.ownerNote} />
          <InfoField label="Nomor Handphone / WhatsApp" icon="material-symbols:call-outline" value="+62 812-9844-3110" />
          <InfoField label="Alamat Email Korespondensi" icon="material-symbols:mail-outline" value={`${slugEmail}@huniyuk.co.id`} />
        </div>
      </section>

      <section className="flex flex-col gap-4 rounded-2xl bg-white p-5 shadow-xs sm:p-6">
        <div className="flex items-start gap-3">
          <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-aqua text-xs font-bold text-brand">2</span>
          <div>
            <h2 className="text-base font-bold text-ink sm:text-lg">Informasi Detail Properti &amp; Kos</h2>
            <p className="text-xs text-muted">Nama komersial, klasifikasi penghuni, dan koordinat akurat GPS.</p>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <InfoBox label="Nama Listing Kos" value={item.name} />
          <InfoBox label="Kapasitas Kamar" value={`${item.rooms} Unit Kamar Tidur`} />
          <InfoBox label="Tipe Penghuni" icon="material-symbols:groups-outline" value={residentTypeLabel} accent />
        </div>

        <InfoBox label="Alamat Fisik Lengkap" value={item.address} />

        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="inline-flex items-center gap-1 font-semibold text-brand">
              <Icon icon="material-symbols:my-location" className="size-4" />
              Pinpoint Titik Lokasi GPS: -6.230782, 106.809583
            </span>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.address)}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-brand hover:underline"
            >
              Buka di Google Maps
              <Icon icon="material-symbols:open-in-new" className="size-3.5" />
            </a>
          </div>

          <div className="relative flex h-52 flex-col justify-end overflow-hidden rounded-xl border border-line bg-surface-mid p-3.5">
            <img src={MAP_PREVIEW_IMG} alt={`Peta lokasi ${item.name}`} loading="lazy" className="pointer-events-none absolute inset-0 size-full object-cover" />
            <div className="relative z-10 inline-flex max-w-xs items-center gap-3 rounded-xl bg-white px-3.5 py-2.5 shadow-md">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                <Icon icon="material-symbols:apartment" className="size-5" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-ink">{item.name}</p>
                <p className="truncate text-[11px] text-muted">Radius 450m dari area strategis &amp; kampus</p>
              </div>
            </div>
          </div>

          <p className="flex items-center gap-1.5 text-xs text-muted">
            <Icon icon="material-symbols:info-outline" className="size-4 shrink-0 text-body" />
            Titik koordinat tervalidasi otomatis dengan sistem Geo-Database DKI Jakarta.
          </p>
        </div>
      </section>

      <section className="flex flex-col gap-4 rounded-2xl bg-white p-5 shadow-xs sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="flex items-start gap-3">
            <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-aqua text-xs font-bold text-brand">3</span>
            <div>
              <h2 className="text-base font-bold text-ink sm:text-lg">Dokumen Kepemilikan &amp; Bukti Legalitas</h2>
              <p className="text-xs text-muted">Dokumen terenkripsi 256-bit dan diaudit khusus untuk kurasi internal.</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-surface-mid px-2.5 py-1 text-2xs font-semibold text-body">
            <Icon icon="material-symbols:lock-outline" className="size-3.5" />
            Enkripsi 256-Bit
          </span>
        </div>

        <DocItem title={`SHM_${item.name.replace(/\s+/g, '_')}.pdf`} badge="Terverifikasi Sistem" sub="Sertifikat Hak Milik (SHM) Asli • 2.4 MB • Diunggah 18 Mei 2025" danger />
        <DocItem title={`PBB_Lunas_${new Date().getFullYear()}.pdf`} badge="Wajib Terlampir" sub="Surat Pemberitahuan Pajak Terutang (SPPT) & Resi Lunas • 1.8 MB" />

        <div className="flex flex-col gap-3 rounded-xl bg-surface-low p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <p className="font-bold text-ink">Foto KTP Pemilik / Penanggung Jawab Legal</p>
            <span className="inline-flex items-center gap-1 font-medium text-brand">
              <Icon icon="material-symbols:verified-user-outline" className="size-3.5" />
              Watermark Otomatis HuniYuk Aktif
            </span>
          </div>
          <div className="grid items-center gap-4 sm:grid-cols-2">
            <div className="relative flex h-36 items-center justify-center overflow-hidden rounded-xl border border-line bg-slate-600/85 p-3">
              <div className="w-full max-w-[230px] rounded-lg border border-sky-300/70 bg-gradient-to-br from-sky-200 via-cyan-100 to-blue-200 p-2.5 text-[9px] text-slate-900 shadow-sm">
                <p className="text-center text-[8px] font-extrabold tracking-wide">REPUBLIK INDONESIA</p>
                <p className="border-b border-slate-400/50 pb-0.5 text-center text-[7px] font-semibold">KARTU TANDA PENDUDUK ELEKTRONIK</p>
                <div className={`mt-1.5 flex items-center justify-between gap-2 ${revealKtp ? '' : 'blur-[1.5px]'}`}>
                  <div className="space-y-0.5 leading-tight">
                    <p className="font-bold">NIK : 3174071205880004</p>
                    <p>Nama : {item.owner.toUpperCase()}</p>
                    <p>Alamat : JL. SENOPATI DALAM</p>
                    <p>Status : BERLAKU SEUMUR HIDUP</p>
                  </div>
                  <div className="flex h-12 w-9 shrink-0 items-center justify-center rounded bg-red-600/80 text-white">
                    <Icon icon="material-symbols:person" className="size-6" />
                  </div>
                </div>
              </div>
              <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-slate-900/25 text-center text-[10px] font-extrabold tracking-wider text-white drop-shadow">
                HANYA UNTUK VERIFIKASI HUNIYUK
              </span>
            </div>

            <div className="flex flex-col gap-1.5 text-xs">
              <p className="inline-flex items-center gap-1 font-bold text-on-mint">
                <Icon icon="material-symbols:check-circle" className="size-4" />
                NIK &amp; Nama Sesuai Profil Pemilik
              </p>
              <p className="leading-relaxed text-body">
                NIK: <strong className="text-ink">3174************</strong> (Tersensor demi standar perlindungan privasi data pribadi UU PDP). Nomor terverifikasi cocok dengan data Dukcapil.
              </p>
              <button type="button" onClick={() => setRevealKtp((v) => !v)} className="mt-0.5 inline-flex items-center gap-1 self-start font-semibold text-brand hover:underline">
                <Icon icon="material-symbols:search" className="size-4" />
                {revealKtp ? 'Sembunyikan Resolusi Asli KTP' : 'Periksa Resolusi Asli KTP'}
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <p className="font-bold text-ink">Bukti Fisik Bangunan &amp; Kamar (3 Foto Terunggah)</p>
            <span className="rounded-full bg-mint-bright/60 px-2.5 py-0.5 text-[11px] font-semibold text-on-mint">
              Lengkap (Min. 3 Foto)
            </span>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {PHYSICAL_PROOFS.map((p) => (
              <div key={p.cap} className="flex flex-col gap-1.5">
                <div className="h-24 overflow-hidden rounded-xl bg-surface-mid sm:h-28">
                  <SafeImage src={item.photo || p.src} alt={p.cap} className="size-full object-cover" />
                </div>
                <p className="text-[11px] font-medium text-body">{p.cap}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function InfoField({ label, value, icon, accent }: { label: string; value: string; icon?: string; accent?: boolean }) {
  return (
    <div>
      <p className="text-[10px] font-bold tracking-wider text-muted uppercase">{label}</p>
      <p className={`mt-1 flex items-center gap-1.5 text-sm font-bold leading-snug ${accent ? 'text-brand' : 'text-ink'}`}>
        {icon && <Icon icon={icon} className="size-4 shrink-0 text-brand" />}
        <span>{value}</span>
      </p>
    </div>
  );
}

function InfoBox({ label, value, icon, accent }: { label: string; value: string; icon?: string; accent?: boolean }) {
  return (
    <div className="rounded-xl bg-surface-low p-3.5">
      <InfoField label={label} value={value} icon={icon} accent={accent} />
    </div>
  );
}

function DocItem({ title, badge, sub, danger }: { title: string; badge: string; sub: string; danger?: boolean }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-surface-low p-3.5">
      <div className="flex items-center gap-3">
        <span className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${danger ? 'bg-danger-soft text-danger-ink' : 'bg-aqua text-brand'}`}>
          <Icon icon={danger ? 'material-symbols:picture-as-pdf-outline' : 'material-symbols:description-outline'} className="size-5" />
        </span>
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-sm font-bold text-ink">{title}</p>
            <span className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${danger ? 'bg-mint-bright/60 text-on-mint' : 'bg-surface-mid text-body'}`}>{badge}</span>
          </div>
          <p className="text-xs text-muted">{sub}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button type="button" className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-white px-3 py-1.5 text-xs font-semibold text-ink hover:bg-surface-mid">
          <Icon icon="material-symbols:visibility-outline" className="size-4" />
          Lihat
        </button>
        <button
          type="button"
          aria-label={`Unduh ${title}`}
          className="inline-flex size-8 items-center justify-center rounded-lg border border-line bg-white text-ink hover:bg-surface-mid"
        >
          <Icon icon="material-symbols:download" className="size-4" />
        </button>
      </div>
    </div>
  );
}