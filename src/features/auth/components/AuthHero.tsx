import { Icon } from '@iconify/react';

const POINTS = [
  { icon: 'material-symbols:verified-outline', text: 'Kos dicek tim HuniYuk sebelum tampil di katalog' },
  { icon: 'material-symbols:payments-outline', text: 'Harga sewa transparan, bayar tagihan langsung dari aplikasi' },
  { icon: 'material-symbols:build-outline', text: 'Lapor kerusakan kamar dan pantau penanganannya' },
];

export function AuthHero() {
  return (
    <aside className="relative hidden overflow-hidden bg-slate-900 lg:col-span-7 lg:block" aria-hidden="true">
      <img src="/images/auth-interior.jpg" alt="" className="absolute inset-0 size-full scale-105 object-cover" />
      <div className="absolute inset-0 bg-linear-to-t from-slate-950/90 via-slate-950/30 to-slate-900/40" />

      <div className="absolute top-8 right-8 flex items-center gap-2 rounded-full border border-white/50 bg-white/90 px-4 py-2 shadow-lg backdrop-blur-md">
        <span className="size-2 rounded-full bg-emerald-500" />
        <span className="text-xs font-bold text-slate-900">Kos Terverifikasi HuniYuk</span>
      </div>

      <div className="absolute inset-x-[11.4%] bottom-10 overflow-hidden rounded-2xl border border-white/20 bg-teal-900/45 p-7 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] backdrop-blur-lg">
        <div className="absolute -top-12 -right-12 size-32 rounded-full bg-teal-400/20 blur-[40px]" />
        <p className="relative text-lg leading-7 font-bold tracking-[-0.025em] text-white">Cari, sewa, dan kelola kos dalam satu tempat.</p>
        <ul className="relative mt-4 flex flex-col gap-2.5 border-t border-white/15 pt-4">
          {POINTS.map((p) => (
            <li key={p.text} className="flex items-center gap-3 text-sm text-white/90">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-teal-400/25 text-teal-100">
                <Icon icon={p.icon} className="size-4" />
              </span>
              {p.text}
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
