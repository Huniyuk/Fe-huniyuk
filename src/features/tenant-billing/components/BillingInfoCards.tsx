import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { PATHS } from '@/shared/config/paths';
import { billingHelpCards } from '@/features/tenant-billing/data/tenant-billing.mock';

export function BillingInfoCards() {
  return (
    <section className="space-y-5">
      {/* 3 Kartu Bantuan / Kebijakan */}
      <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-3">
        {billingHelpCards.map((card) => (
          <div
            key={card.id}
            className="flex flex-col justify-between rounded-2xl bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] sm:p-6"
          >
            <div>
              <div
                className={`flex size-9 items-center justify-center rounded-xl bg-[#EEF2F6] ${card.iconColor}`}
              >
                <Icon
                  icon={card.icon}
                  className="size-5"
                  aria-hidden="true"
                />
              </div>

              <h3 className="mt-4 text-sm font-bold text-[#1E293B] sm:text-[15px]">
                {card.title}
              </h3>

              <p className="mt-2 text-xs leading-relaxed text-slate-500">
                {card.description}
              </p>
            </div>

            <div className="mt-5 pt-1">
              <a
                href={card.href}
                className="inline-block text-xs font-semibold text-brand hover:underline"
              >
                {card.linkLabel}
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Banner Arsip Bukti Bayar & Kuitansi */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl bg-[#EEF2FF]/75 px-5 py-4 sm:flex-row sm:items-center sm:px-6">
        <div className="flex items-start gap-3.5 sm:items-center">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand text-white">
            <Icon
              icon="material-symbols:receipt-long-outline"
              className="size-5"
              aria-hidden="true"
            />
          </div>
          <div>
            <h4 className="text-sm font-bold text-[#1E293B]">
              Mencari Arsip Bukti Bayar & Kuitansi Sebelumnya?
            </h4>
            <p className="mt-0.5 text-xs text-slate-500">
              Seluruh transaksi dari awal masa huni tersimpan rapi dan dapat
              diunduh untuk kebutuhan reimburse kantor atau orang tua.
            </p>
          </div>
        </div>

        <Link
          to={PATHS.tenantBillingHistory}
          className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-brand shadow-2xs transition hover:bg-slate-50 sm:self-center"
        >
          <span>Lihat Seluruh Riwayat Pembayaran Sebelumnya</span>
          <Icon
            icon="material-symbols:arrow-forward-rounded"
            className="size-4"
            aria-hidden="true"
          />
        </Link>
      </div>
    </section>
  );
}