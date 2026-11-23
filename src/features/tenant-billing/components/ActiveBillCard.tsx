import { Icon } from '@iconify/react';
import { Card } from '@/shared/components/ui/Card';
import { activeBillData } from '@/features/tenant-billing/data/tenant-billing.mock';

function formatRupiah(amount: number) {
  const abs = Math.abs(amount).toLocaleString('id-ID');
  return amount < 0 ? `-Rp ${abs}` : `Rp ${abs}`;
}

export function ActiveBillCard() {
  return (
    <Card className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_2px_8px_rgba(15,23,42,0.03)]">
      {/* Garis gradasi hijau di tepi atas kartu */}
      <div className="h-1.5 w-full bg-gradient-to-r from-[#0F6E5D] via-[#10B981] to-[#6EE7B7]" />

      <div className="p-5 sm:p-7">
        {/* Baris atas: Status, Nomor Faktur & Jatuh Tempo */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF3C7] px-3 py-1 text-xs font-semibold text-[#B45309]">
              <span className="size-1.5 rounded-full bg-[#F59E0B]" />
              {activeBillData.statusLabel}
            </span>

            <span className="text-xs text-muted">
              Faktur:{' '}
              <strong className="font-bold text-ink">
                {activeBillData.invoiceNumber}
              </strong>
            </span>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FEE2E2]/85 px-3.5 py-1 text-xs font-semibold text-ink/80">
            <Icon
              icon="material-symbols:alarm-outline-rounded"
              className="size-3.5 text-[#DC2626]"
              aria-hidden="true"
            />
            <span>
              Jatuh Tempo: <strong className="font-bold text-[#DC2626]">15 Juni 2025</strong> (Tersisa 5 Hari)
            </span>
          </span>
        </div>

        {/* Isi 2 Kolom: Rincian Biaya (kiri) & Ringkasan Tagihan (kanan) */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Kolom Kiri (7 kolom) */}
          <div className="space-y-4 lg:col-span-7">
            <div className="flex items-center gap-3.5">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#E6F4F1] text-brand">
                <Icon
                  icon="material-symbols:receipt-long-outline"
                  className="size-5"
                  aria-hidden="true"
                />
              </div>
              <div>
                <h2 className="text-base font-bold text-ink sm:text-lg">
                  {activeBillData.roomTitle}
                </h2>
                <p className="text-xs text-muted">
                  {activeBillData.roomSubtitle}
                </p>
              </div>
            </div>

            {/* Tabel Rincian Item */}
            <div className="divide-y divide-slate-200/70 rounded-xl bg-[#EEF2F6]/75 px-4 py-1 sm:px-5">
              {activeBillData.items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-4 py-3.5"
                >
                  <div className="flex items-start gap-2.5">
                    <Icon
                      icon={item.icon}
                      className={`mt-0.5 size-4 shrink-0 ${
                        item.isDiscount ? 'text-brand' : 'text-muted'
                      }`}
                      aria-hidden="true"
                    />
                    <div>
                      <p
                        className={`text-xs sm:text-[13px] ${
                          item.isDiscount
                            ? 'font-semibold text-brand'
                            : 'font-medium text-ink/90'
                        }`}
                      >
                        {item.label}
                      </p>
                      {item.sublabel && (
                        <p className="mt-0.5 text-[11px] text-muted">
                          {item.sublabel}
                        </p>
                      )}
                    </div>
                  </div>

                  <span
                    className={`shrink-0 text-xs font-bold sm:text-sm ${
                      item.isDiscount ? 'text-brand' : 'text-ink'
                    }`}
                  >
                    {formatRupiah(item.amount)}
                  </span>
                </div>
              ))}
            </div>

            {/* Kotak Info Pencatatan Meteran */}
            <div className="flex items-start gap-3 rounded-xl bg-[#EEF2FF]/80 px-4 py-3.5 text-xs leading-relaxed text-slate-600">
              <Icon
                icon="material-symbols:info-outline-rounded"
                className="mt-0.5 size-4 shrink-0 text-brand"
                aria-hidden="true"
              />
              <p>{activeBillData.meterNote}</p>
            </div>
          </div>

          {/* Kolom Kanan (5 kolom): Ringkasan Tagihan */}
          <div className="rounded-2xl border border-slate-200/70 bg-[#EEF2F6]/65 p-5 sm:p-6 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold tracking-wider text-muted uppercase">
                Ringkasan Tagihan
              </span>
              <span className="rounded-full bg-brand px-2.5 py-0.5 text-[11px] font-semibold text-white">
                Tunggal
              </span>
            </div>

            <div className="mt-4">
              <p className="text-xs text-muted">Total Pembayaran</p>
              <p className="mt-1 text-3xl font-extrabold tracking-tight text-brand sm:text-[38px]">
                {formatRupiah(activeBillData.totalAmount)}
              </p>
              <p className="mt-1 text-[11px] text-muted">
                {activeBillData.taxNote}
              </p>
            </div>

            <ul className="mt-5 space-y-2.5 border-t border-slate-200/80 pt-4 text-xs text-slate-600">
              {activeBillData.guarantees.map((text) => (
                <li key={text} className="flex items-center gap-2">
                  <Icon
                    icon="material-symbols:check-circle-outline-rounded"
                    className="size-4 shrink-0 text-brand"
                    aria-hidden="true"
                  />
                  <span>{text}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 space-y-2.5">
              <button
                type="button"
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
              >
                <Icon
                  icon="material-symbols:account-balance-wallet-outline"
                  className="size-4"
                  aria-hidden="true"
                />
                <span>Bayar Sekarang</span>
                <Icon
                  icon="material-symbols:arrow-forward-rounded"
                  className="size-4"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200/80 bg-white px-5 py-2.5 text-xs font-semibold text-ink/85 shadow-2xs transition hover:bg-slate-50"
              >
                <Icon
                  icon="material-symbols:download-rounded"
                  className="size-4"
                  aria-hidden="true"
                />
                <span>Download Tagihan PDF</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}