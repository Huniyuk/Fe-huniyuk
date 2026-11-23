import { Icon } from '@iconify/react';

export function PaymentHistorySummary() {
  return (
    <section
      aria-label="Ringkasan riwayat pembayaran"
      className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-3"
    >
      {/* Kartu 1: Total Dibayarkan Tahun Ini */}
      <div className="relative overflow-hidden rounded-2xl bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] sm:p-6">
        <div className="relative z-10 flex items-center justify-between gap-2">
          <div className="flex size-10 items-center justify-center rounded-xl bg-[#A7F3D0]/60 text-brand">
            <Icon
              icon="material-symbols:payments-outline-rounded"
              className="size-5"
              aria-hidden="true"
            />
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#6EE7B7] px-3 py-1 text-[11px] font-semibold text-[#064E3B]">
            <span className="size-1.5 rounded-full bg-[#059669]" />
            Tahun Berjalan 2025
          </span>
        </div>

        <div className="relative z-10 mt-5">
          <p className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
            Total Dibayarkan Tahun Ini
          </p>
          <p className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#1E293B] sm:text-[28px]">
            Rp 9.250.000
          </p>
        </div>

        <div className="relative z-10 mt-4 flex items-center justify-between gap-2 pt-1 text-xs">
          <span className="text-slate-500">Status Kelengkapan:</span>
          <span className="inline-flex items-center gap-1 font-semibold text-brand">
            <Icon
              icon="material-symbols:check-circle-outline-rounded"
              className="size-4"
              aria-hidden="true"
            />
            5 Transaksi Lunas
          </span>
        </div>

        {/* Dekorasi lingkaran lembut kanan bawah */}
        <div className="pointer-events-none absolute -right-6 -bottom-10 size-28 rounded-full bg-[#E6F4F1]/80" />
      </div>

      {/* Kartu 2: Rata-Rata Pengeluaran Sewa */}
      <div className="relative overflow-hidden rounded-2xl bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] sm:p-6">
        <div className="relative z-10 flex items-center justify-between gap-2">
          <div className="flex size-10 items-center justify-center rounded-xl bg-[#EEF2F6] text-slate-600">
            <Icon
              icon="material-symbols:monitoring-rounded"
              className="size-5"
              aria-hidden="true"
            />
          </div>

          {/* Mini Bar Chart Dekoratif */}
          <div className="flex items-end gap-1" aria-hidden="true">
            <span className="h-2.5 w-1 rounded-full bg-[#CBD5E1]" />
            <span className="h-3.5 w-1 rounded-full bg-[#94A3B8]" />
            <span className="h-3 w-1 rounded-full bg-[#94A3B8]" />
            <span className="h-4.5 w-1 rounded-full bg-[#2DD4BF]" />
            <span className="h-5.5 w-1 rounded-full bg-brand" />
          </div>
        </div>

        <div className="relative z-10 mt-5">
          <p className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
            Rata-Rata Pengeluaran Sewa
          </p>
          <p className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#1E293B] sm:text-[28px]">
            Rp 1.850.000{' '}
            <span className="text-xs font-medium text-slate-500">/ bulan</span>
          </p>
        </div>

        <div className="relative z-10 mt-4 flex items-center justify-between gap-2 pt-1 text-xs">
          <span className="text-slate-500">Stabilitas Tarif:</span>
          <span className="font-semibold text-brand">Tepat Waktu (100%)</span>
        </div>

        {/* Dekorasi lingkaran lembut kanan bawah */}
        <div className="pointer-events-none absolute -right-6 -bottom-10 size-28 rounded-full bg-[#EEF2F6]/70" />
      </div>

      {/* Kartu 3: Kuitansi Terverifikasi */}
      <div className="relative overflow-hidden rounded-2xl bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] sm:p-6">
        <div className="relative z-10 flex items-center justify-between gap-2">
          <div className="flex size-10 items-center justify-center rounded-xl bg-[#A7F3D0]/60 text-brand">
            <Icon
              icon="material-symbols:receipt-long-outline"
              className="size-5"
              aria-hidden="true"
            />
          </div>

          <span className="inline-flex items-center gap-1 rounded-full bg-[#EEF2FF] px-3 py-1 text-[11px] font-semibold text-[#4F46E5]">
            <Icon
              icon="material-symbols:qr-code-2-rounded"
              className="size-3.5"
              aria-hidden="true"
            />
            e-Kuitansi Legal
          </span>
        </div>

        <div className="relative z-10 mt-5">
          <p className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
            Kuitansi Terverifikasi
          </p>
          <p className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#1E293B] sm:text-[28px]">
            5 Lembar{' '}
            <span className="text-xs font-medium text-slate-500">Resmi</span>
          </p>
        </div>

        <div className="relative z-10 mt-4 flex items-center justify-between gap-2 pt-1 text-xs">
          <span className="text-slate-500">Validasi Pengelola:</span>
          <span className="inline-flex items-center gap-1 font-semibold text-brand">
            <Icon
              icon="material-symbols:verified-user-outline-rounded"
              className="size-4"
              aria-hidden="true"
            />
            Tercatat Digital
          </span>
        </div>

        {/* Dekorasi lingkaran lembut kanan bawah */}
        <div className="pointer-events-none absolute -right-6 -bottom-10 size-28 rounded-full bg-[#E6F4F1]/80" />
      </div>
    </section>
  );
}