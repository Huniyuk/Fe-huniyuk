import { formatRupiah } from '@/shared/utils/format-currency';

/** Bar harga lengket di bawah layar (hanya < lg) karena kartu pengajuan berada di akhir halaman pada mobile. */
export function MobileBookingBar({ monthly, original }: { monthly: number; original: number }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-3 border-t border-slate-200/80 bg-white/95 px-4 py-3 shadow-[0_-8px_20px_-12px_rgba(19,27,46,0.25)] backdrop-blur lg:hidden">
      <p className="flex flex-col">
        <s className="text-2xs text-muted">{formatRupiah(original)}</s>
        <span className="text-lg leading-6 font-extrabold text-brand">
          {formatRupiah(monthly)}
          <span className="text-xs font-medium text-body"> / bulan</span>
        </span>
      </p>
      <a href="#pengajuan-sewa" className="shrink-0 rounded-xl bg-brand px-4 py-2.5 text-sm font-bold text-white shadow-sm hover:brightness-110">
        Ajukan Sewa
      </a>
    </div>
  );
}
