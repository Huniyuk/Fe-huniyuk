import { useState } from 'react';
import { Icon } from '@iconify/react';
import { paymentChannels } from '@/features/tenant-billing/data/tenant-billing.mock';

export function PaymentChannelsSection() {
  const [selectedChannel, setSelectedChannel] = useState<string>('bca-va');
  const [isAutoDebitEnabled, setIsAutoDebitEnabled] = useState<boolean>(true);

  return (
    <section className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
      {/* Kolom Kiri (8 kolom): Header + Grid 2x2 Metode Pembayaran */}
      <div className="flex flex-col justify-between gap-4 lg:col-span-8">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-[#1E293B] sm:text-[20px]">
              Pilihan Kanal Pembayaran
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Pilih metode penyelesaian transaksi tercepat tanpa konfirmasi manual.
            </p>
          </div>

          <span className="inline-flex items-center gap-1 rounded-full bg-[#6EE7B7] px-3 py-1 text-[11px] font-semibold text-[#064E3B]">
            <Icon
              icon="material-symbols:bolt-rounded"
              className="size-3.5"
              aria-hidden="true"
            />
            Instan 24 Jam
          </span>
        </div>

        {/* Grid 2x2 Metode Pembayaran */}
        <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2">
          {paymentChannels.map((channel) => {
            const isSelected = selectedChannel === channel.id;

            return (
              <div
                key={channel.id}
                role="button"
                tabIndex={0}
                onClick={() => setSelectedChannel(channel.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedChannel(channel.id);
                  }
                }}
                className={`flex cursor-pointer flex-col justify-between rounded-2xl bg-white p-5 transition-all ${
                  isSelected
                    ? 'shadow-[0_4px_14px_rgba(15,23,42,0.05)] ring-1 ring-slate-200/80'
                    : 'shadow-[0_2px_10px_rgba(15,23,42,0.03)] hover:shadow-[0_4px_14px_rgba(15,23,42,0.05)]'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex size-9 items-center justify-center rounded-xl bg-[#EEF2F6] text-brand">
                      <Icon
                        icon={channel.icon}
                        className="size-5"
                        aria-hidden="true"
                      />
                    </div>

                    {isSelected ? (
                      <span className="flex size-5 items-center justify-center rounded-full bg-brand text-white">
                        <Icon
                          icon="material-symbols:check-rounded"
                          className="size-3.5"
                          aria-hidden="true"
                        />
                      </span>
                    ) : (
                      <span className="size-5 rounded-full border border-slate-300 bg-white" />
                    )}
                  </div>

                  <div className="mt-4">
                    <div className="flex items-center gap-2">
                      <h3 className="text-[13px] font-bold text-[#1E293B]">
                        {channel.name}
                      </h3>
                      {channel.badge && (
                        <span className="rounded-md bg-[#6EE7B7] px-2 py-0.5 text-[10px] font-bold text-[#064E3B]">
                          {channel.badge}
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-[11px] text-slate-500">
                      {channel.subtitle}
                    </p>
                  </div>
                </div>

                <div className="mt-4">
                  {channel.isActionLink ? (
                    <span className="inline-block text-xs font-semibold text-brand hover:underline">
                      {channel.accountOrNote}
                    </span>
                  ) : (
                    <p
                      className={
                        channel.id === 'ewallet'
                          ? 'text-[11px] font-semibold text-slate-600'
                          : 'text-[15px] font-bold tracking-wide text-[#1E293B]'
                      }
                    >
                      {channel.accountOrNote}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Kolom Kanan (4 kolom): Auto-Debit Sewa */}
      <div className="flex flex-col justify-between rounded-2xl bg-[#EEF2F6]/85 p-5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] sm:p-6 lg:col-span-4">
        <div>
          <div className="flex items-center gap-2">
            <Icon
              icon="material-symbols:autorenew"
              className="size-5 text-brand"
              aria-hidden="true"
            />
            <h3 className="text-[17px] font-bold text-brand">Auto-Debit Sewa</h3>
          </div>

          <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
            Hindari kelupaan atau denda keterlambatan dengan mendebit otomatis
            tagihan sewa kamar Anda tiap bulan.
          </p>

          {/* Box Putih Toggle Aktifkan Pembayaran Otomatis */}
          <div className="mt-4 flex items-center justify-between gap-3 rounded-xl bg-white p-3.5 shadow-[0_1px_4px_rgba(15,23,42,0.03)]">
            <div>
              <p className="text-xs font-bold text-[#1E293B]">
                Aktifkan Pembayaran Otomatis
              </p>
              <p className="mt-0.5 text-[11px] text-slate-500">
                Ditarik setiap tanggal 10
              </p>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={isAutoDebitEnabled}
              onClick={() => setIsAutoDebitEnabled((prev) => !prev)}
              className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors ${
                isAutoDebitEnabled ? 'bg-brand' : 'bg-slate-300'
              }`}
            >
              <span
                className={`inline-block size-4 transform rounded-full bg-white shadow-xs transition-transform ${
                  isAutoDebitEnabled ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <ul className="mt-4 space-y-2.5 text-xs text-slate-600">
            <li className="flex items-start gap-2">
              <Icon
                icon="material-symbols:schedule-outline"
                className="mt-0.5 size-4 shrink-0 text-brand"
                aria-hidden="true"
              />
              <span>Notifikasi SMS & WhatsApp dikirim H-2 sebelum pendebetan.</span>
            </li>
            <li className="flex items-start gap-2">
              <Icon
                icon="material-symbols:lock-outline"
                className="mt-0.5 size-4 shrink-0 text-brand"
                aria-hidden="true"
              />
              <span>Dapat dibatalkan atau dijeda kapan saja melalui portal ini.</span>
            </li>
          </ul>
        </div>

        <div className="mt-5 flex items-start gap-2 border-t border-slate-200/70 pt-3.5 text-[11px] font-semibold text-brand">
          <Icon
            icon="material-symbols:check-rounded"
            className="mt-0.5 size-4 shrink-0"
            aria-hidden="true"
          />
          <span>
            Auto-debit aktif melalui BCA OneKlik (Terakhir diperbarui: 12 Mei)
          </span>
        </div>
      </div>
    </section>
  );
}