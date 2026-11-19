import { Icon } from '@iconify/react';

/** Panel foto kanan halaman auth (disembunyikan di bawah lg, sesuai frame mobile). */
export function AuthHero() {
  return (
    <aside className="relative hidden overflow-hidden bg-slate-900 lg:col-span-7 lg:block" aria-hidden="true">
      <img src="/images/auth-interior.jpg" alt="" className="absolute inset-0 size-full scale-105 object-cover" />
      <div className="absolute inset-0 bg-linear-to-t from-slate-950/90 via-slate-950/30 to-slate-900/40" />

      <div className="absolute top-8 right-8 flex items-center gap-2 rounded-full border border-white/50 bg-white/90 px-4 py-2 shadow-lg backdrop-blur-md">
        <span className="size-2 rounded-full bg-emerald-500" />
        <span className="text-xs font-bold text-slate-900">100% Terverifikasi &amp; Bebas Tipu-Tipu</span>
      </div>

      <figure className="absolute inset-x-[11.4%] bottom-10 overflow-hidden rounded-2xl border border-white/20 bg-teal-900/45 p-7 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] backdrop-blur-lg">
        <div className="absolute -top-12 -right-12 size-32 rounded-full bg-teal-400/20 blur-[40px]" />
        <div className="relative flex items-center gap-1">
          {Array.from({ length: 5 }, (_, i) => (
            <Icon key={i} icon="material-symbols:star-rounded" className="size-4 text-amber-400" />
          ))}
          <span className="pl-1.5 text-xs font-bold text-white/80">5.0 (Rating Tertinggi)</span>
        </div>
        <blockquote className="relative mt-3 pb-2 text-lg leading-7 font-medium tracking-[-0.025em] text-white/95">
          “Mencari kos dekat kampus dan kantor jadi jauh lebih praktis tanpa takut tertipu foto palsu. Proses
          booking langsung beres!”
        </blockquote>
        <figcaption className="relative mt-3 flex items-center gap-3 border-t border-white/15 pt-3">
          <span className="flex size-10 items-center justify-center rounded-full bg-linear-45 from-teal-400 to-teal-200 text-sm font-bold text-teal-950 shadow-md">
            SA
          </span>
          <span className="flex flex-col">
            <span className="text-sm font-bold text-white">Sarah Annisa</span>
            <span className="text-xs text-teal-200/90">Penyewa Kos Eksklusif Jakarta Selatan</span>
          </span>
        </figcaption>
      </figure>
    </aside>
  );
}
