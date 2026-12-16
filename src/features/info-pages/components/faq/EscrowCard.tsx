import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import { escrowSteps } from '@/features/info-pages/data/faq.data';

export function EscrowCard() {
  return (
    <aside className="flex flex-col gap-5 lg:sticky lg:top-28">
      <div className="flex flex-col gap-4 rounded-3xl bg-surface-mid/70 p-6 shadow-[0_10px_30px_-14px_rgba(0,104,95,0.16)]">
        <div className="flex flex-col gap-1.5">
          <p className="text-[10px] font-bold tracking-[0.12em] text-brand uppercase">Keamanan Terjamin</p>
          <h2 className="text-lg leading-6 font-extrabold text-ink">Sistem Escrow Rekening Bersama HuniYuk</h2>
          <p className="text-xs leading-5 text-body">
            Kami bertindak sebagai penengah netral. Biaya sewa Anda disimpan pada akun penampungan terlisensi BI hingga Anda
            menempati kamar dan menyatakan kepuasan.
          </p>
        </div>

        <div className="relative h-40 overflow-hidden rounded-2xl">
          <img src="/images/room-204.webp" alt="Kamar kos terverifikasi HuniYuk" className="size-full object-cover" />
          <span className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold text-ink shadow-xs backdrop-blur-xs">
            <Icon icon="material-symbols:check-circle" className="size-3.5 text-brand" aria-hidden="true" />
            100% Foto Terverifikasi Lapangan
          </span>
        </div>

        <ol className="flex flex-col gap-2.5 pt-1">
          {escrowSteps.map((step, i) => (
            <li key={step} className="flex items-center gap-3">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand text-[11px] font-bold text-white">
                {i + 1}
              </span>
              <span className={cn('text-xs font-semibold', i === escrowSteps.length - 1 ? 'font-bold text-brand' : 'text-ink')}>
                {step}
              </span>
            </li>
          ))}
        </ol>
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-line/60 bg-white p-5 shadow-xs">
        <div className="flex items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-danger-soft text-danger">
            <Icon icon="material-symbols:emergency-home-outline" className="size-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-bold text-ink">Kendala Darurat</p>
            <p className="text-[11px] font-semibold text-danger">Bantuan Cepat 24 Jam</p>
          </div>
        </div>
        <p className="text-xs leading-5 text-body">
          Pipa air pecah mendadak, korsleting listrik, atau kendala kunci kamar terkunci dari dalam? Langsung kontak jalur teknisi
          darurat kami.
        </p>
        <a
          href="tel:02150887799"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-surface-low px-4 py-2.5 text-xs font-bold text-ink transition hover:bg-surface-mid"
        >
          <Icon icon="material-symbols:call-outline" className="size-4 text-brand" aria-hidden="true" />
          +62 (021) 5088-7799 (Hotline)
        </a>
      </div>
    </aside>
  );
}
