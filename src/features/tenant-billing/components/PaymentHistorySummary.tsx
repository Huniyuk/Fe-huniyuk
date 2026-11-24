import { Icon } from '@iconify/react';

export function PaymentHistorySummary() {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
      {/* Card 1: Total Dibayarkan Tahun Ini */}
      <div className="relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-6 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
        {/* Lingkaran dekoratif pojok kanan bawah */}
        <div
          className="pointer-events-none absolute -right-5 -bottom-6 size-24 rounded-full bg-slate-100/70"
          aria-hidden="true"
        />

        <div className="mb-5 flex items-center justify-between">
          <div className="flex size-11 items-center justify-center rounded-xl bg-[#7CF3D6]/70 text-[#064E3B]">
            <Icon
              icon="material-symbols:payments-outline-rounded"
              className="size-5"
              aria-hidden="true"
            />
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#6EE7B7]/80 px-3 py-1 text-[11px] font-semibold text-[#064E3B]">
            <span className="size-1.5 rounded-full bg-[#065F46]" />
            Tahun Berjalan 2025
          </span>
        </div>

        <p className="mb-1 text-[11px] font-bold tracking-wider text-slate-500 uppercase">
          Total Dibayarkan Tahun Ini
        </p>
        <div className="mb-5 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-[28px]">
          Rp 9.250.000
        </div>

        <div className="relative flex items-center justify-between text-xs">
          <span className="text-slate-500">Status Kelengkapan:</span>
          <span className="inline-flex items-center gap-1 font-bold text-[#006652]">
            <Icon
              icon="material-symbols:check-circle-outline-rounded"
              className="size-4"
              aria-hidden="true"
            />
            5 Transaksi Lunas
          </span>
        </div>
      </div>

      {/* Card 2: Rata-Rata Pengeluaran Sewa */}
      <div className="relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-6 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
        <div
          className="pointer-events-none absolute -right-5 -bottom-6 size-24 rounded-full bg-emerald-50/70"
          aria-hidden="true"
        />

        <div className="mb-5 flex items-center justify-between">
          <div className="flex size-11 items-center justify-center rounded-xl bg-[#E0E7FF] text-[#1E3A8A]">
            <Icon
              icon="material-symbols:monitoring-rounded"
              className="size-5"
              aria-hidden="true"
            />
          </div>

          {/* Mini Bar Chart Dekoratif */}
          <div className="flex h-7 items-end gap-1.5" aria-hidden="true">
            <span className="h-3.5 w-1.5 rounded-full bg-[#B2D3CE]" />
            <span className="h-6 w-1.5 rounded-full bg-[#8CBDB6]" />
            <span className="h-5 w-1.5 rounded-full bg-[#64A69E]" />
            <span className="h-4 w-1.5 rounded-full bg-[#3C8E85]" />
            <span className="h-7 w-1.5 rounded-full bg-[#006652]" />
          </div>
        </div>

        <p className="mb-1 text-[11px] font-bold tracking-wider text-slate-500 uppercase">
          Rata-Rata Pengeluaran Sewa
        </p>
        <div className="mb-5 flex items-baseline gap-1.5">
          <span className="text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-[28px]">
            Rp 1.850.000
          </span>
          <span className="text-xs font-medium text-slate-400">/bulan</span>
        </div>

        <div className="relative flex items-center justify-between text-xs">
          <span className="text-slate-500">Stabilitas Tarif:</span>
          <span className="font-bold text-[#006652]">Tepat Waktu (100%)</span>
        </div>
      </div>

      {/* Card 3: Kuitansi Terverifikasi */}
      <div className="relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-6 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
        <div
          className="pointer-events-none absolute -right-5 -bottom-6 size-24 rounded-full bg-[#A7F3D0]/55"
          aria-hidden="true"
        />

        <div className="mb-5 flex items-center justify-between">
          <div className="flex size-11 items-center justify-center rounded-xl bg-[#6EE7B7]/85 text-[#064E3B]">
            <Icon
              icon="material-symbols:receipt-long-outline-rounded"
              className="size-5"
              aria-hidden="true"
            />
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E0E7FF]/80 px-3 py-1 text-[11px] font-semibold text-[#1E3A8A]">
            <Icon
              icon="material-symbols:qr-code-2-rounded"
              className="size-3.5"
              aria-hidden="true"
            />
            e-Kuitansi Legal
          </span>
        </div>

        <p className="mb-1 text-[11px] font-bold tracking-wider text-slate-500 uppercase">
          Kuitansi Terverifikasi
        </p>
        <div className="mb-5 flex items-baseline gap-2">
          <span className="text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-[28px]">
            5 Lembar
          </span>
          <span className="text-xs font-medium text-slate-500">Resmi</span>
        </div>

        <div className="relative flex items-center justify-between text-xs">
          <span className="text-slate-500">Validasi Pengelola:</span>
          <span className="inline-flex items-center gap-1 font-bold text-[#006652]">
            <Icon
              icon="material-symbols:verified-user-outline-rounded"
              className="size-4"
              aria-hidden="true"
            />
            Tercatat Digital
          </span>
        </div>
      </div>
    </div>
  );
}