import { Icon } from '@iconify/react';
import { Link } from 'react-router-dom';
import { PATHS } from '@/shared/config/paths';
import { cn } from '@/shared/utils/cn';

const STEPS = [
  { title: 'Pengisian Formulir', text: 'Lengkapi data properti, titik lokasi, tarif, dan foto fasad.', active: true },
  { title: 'Verifikasi Berkas Kurasi', text: 'Audit data 1x24 jam kerja oleh tim kurator HuniYuk.' },
  { title: 'Properti Tayang & Dipesan', text: 'Listing langsung dipromosikan ke calon penyewa terverifikasi.' },
];

const BENEFITS = [
  { icon: 'material-symbols:account-balance-outline', title: 'Rekening Escrow Aman', text: 'Pencairan sewa otomatis tepat waktu setiap tanggal 1 langsung ke rekening Anda.' },
  { icon: 'material-symbols:verified-user-outline', title: 'Calon Penghuni Terverifikasi', text: 'Seluruh penyewa wajib verifikasi identitas resmi sebelum check-in.' },
  { icon: 'material-symbols:receipt-long-outline', title: 'Manajemen Tagihan Digital', text: 'Pengingat tagihan bulanan otomatis via WhatsApp dan rekonsiliasi instan.' },
];

export function PropertySidebar() {
  return (
    <aside className="flex flex-col gap-5 lg:sticky lg:top-24">
      <section aria-labelledby="steps-title" className="rounded-2xl bg-white p-5 shadow-xs">
        <h2 id="steps-title" className="font-bold text-ink">
          Tahapan Verifikasi Properti
        </h2>
        <p className="mt-1 text-xs text-body">Proses kilat tanpa survei berbelit untuk memprioritaskan keterisian kamar Anda.</p>
        <ol className="mt-4 flex flex-col gap-4">
          {STEPS.map((s, i) => (
            <li key={s.title} className="flex gap-3">
              <span className={cn('flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-bold', s.active ? 'bg-brand text-white' : 'bg-surface-mid text-body')}>{i + 1}</span>
              <div>
                <p className="flex items-center gap-2 text-sm font-semibold text-ink">
                  {s.title}
                  {s.active && <span className="rounded-full bg-mint-bright/60 px-2 text-2xs font-semibold text-on-mint">Aktif</span>}
                </p>
                <p className="text-xs text-body">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="benefit-title" className="rounded-2xl bg-brand p-5 text-white shadow-xs">
        <h2 id="benefit-title" className="font-bold">
          Keuntungan Mitra HuniYuk
        </h2>
        <ul className="mt-4 flex flex-col gap-4">
          {BENEFITS.map((b) => (
            <li key={b.title} className="flex gap-3">
              <Icon icon={b.icon} className="mt-0.5 size-5 shrink-0 text-aqua" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold">{b.title}</p>
                <p className="text-xs text-white/75">{b.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <Link to={PATHS.contact} className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xs transition hover:bg-surface-low">
        <Icon icon="material-symbols:support-agent" className="size-8 shrink-0 text-brand" aria-hidden="true" />
        <div>
          <p className="text-2xs text-muted">Butuh bantuan konsultasi?</p>
          <p className="text-sm font-semibold text-ink">Layanan Pendampingan Mitra</p>
          <p className="text-2xs text-body">Senin - Minggu (08.00 - 21.00 WIB)</p>
        </div>
      </Link>
    </aside>
  );
}
