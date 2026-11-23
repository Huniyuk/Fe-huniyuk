import { useMemo, useState } from 'react';
import { Icon } from '@iconify/react';
import {
  paymentHistoryList,
  paymentHistoryTabs,
  type TransactionCategory,
} from '@/features/tenant-billing/data/payment-history.mock';

export function PaymentHistoryTable() {
  const [activeTab, setActiveTab] =
    useState<TransactionCategory>('Semua Transaksi');
  const [search, setSearch] = useState('');
  const [selectedYear, setSelectedYear] = useState('2025');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);

  const filteredTransactions = useMemo(() => {
    return paymentHistoryList.filter((item) => {
      const matchesTab =
        activeTab === 'Semua Transaksi' || item.category === activeTab;

      const keyword = search.toLowerCase();
      const matchesSearch =
        item.invoiceNumber.toLowerCase().includes(keyword) ||
        item.trxId.toLowerCase().includes(keyword) ||
        item.periodTitle.toLowerCase().includes(keyword) ||
        item.methodLabel.toLowerCase().includes(keyword);

      const matchesYear =
        selectedYear === 'all' || item.year === selectedYear;

      const matchesStatus =
        selectedStatus === 'all' || item.status === selectedStatus;

      return matchesTab && matchesSearch && matchesYear && matchesStatus;
    });
  }, [activeTab, search, selectedYear, selectedStatus]);

  const handleResetFilter = () => {
    setActiveTab('Semua Transaksi');
    setSearch('');
    setSelectedYear('2025');
    setSelectedStatus('all');
    setCurrentPage(1);
  };

  return (
    <section className="space-y-5">
      {/* Kartu Filter & Pencarian */}
      <div className="space-y-4 rounded-2xl bg-white p-4 shadow-[0_2px_10px_rgba(15,23,42,0.03)] sm:p-5">
        {/* Baris 1: Tabs Kategori & Keterangan Periode */}
        <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 lg:flex-row lg:items-center">
          <div className="inline-flex flex-wrap items-center gap-1 self-start rounded-xl bg-[#EEF2F6] p-1">
            {paymentHistoryTabs.map((tab) => {
              const isActive = activeTab === tab.label;

              return (
                <button
                  key={tab.label}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.label);
                    setCurrentPage(1);
                  }}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs transition ${
                    isActive
                      ? 'bg-white font-bold text-brand shadow-2xs'
                      : 'font-medium text-slate-600 hover:text-[#1E293B]'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                      isActive
                        ? 'bg-[#A7F3D0] text-[#064E3B]'
                        : 'bg-slate-200/80 text-slate-600'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="text-xs text-slate-500">
            Menampilkan catatan periode sewa{' '}
            <strong className="font-bold text-[#1E293B]">
              Januari - Mei 2025
            </strong>
          </p>
        </div>

        {/* Baris 2: Search Input, Dropdown Tahun, Dropdown Status & Reset */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12">
          <div className="relative sm:col-span-2 lg:col-span-5">
            <Icon
              icon="material-symbols:search-rounded"
              className="absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Cari nomor invoice, bulan sewa, atau metode..."
              className="w-full rounded-xl border border-transparent bg-[#EEF2F6]/80 py-2.5 pr-4 pl-10 text-xs text-[#1E293B] outline-none transition placeholder:text-slate-400 focus:border-brand/40 focus:bg-white"
            />
          </div>

          <div className="relative lg:col-span-2">
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              aria-label="Filter Tahun"
              className="w-full cursor-pointer appearance-none rounded-xl bg-[#EEF2F6]/80 py-2.5 pr-9 pl-3.5 text-xs font-semibold text-[#1E293B] outline-none transition hover:bg-[#EEF2F6]"
            >
              <option value="2025">Tahun 2025</option>
              <option value="2024">Tahun 2024</option>
              <option value="all">Semua Tahun</option>
            </select>
            <Icon
              icon="material-symbols:keyboard-arrow-down-rounded"
              className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-slate-500"
              aria-hidden="true"
            />
          </div>

          <div className="relative lg:col-span-3">
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              aria-label="Filter Status Pembayaran"
              className="w-full cursor-pointer appearance-none rounded-xl bg-[#EEF2F6]/80 py-2.5 pr-9 pl-3.5 text-xs font-semibold text-[#1E293B] outline-none transition hover:bg-[#EEF2F6]"
            >
              <option value="all">Semua Status Pembayaran</option>
              <option value="Lunas">Lunas</option>
            </select>
            <Icon
              icon="material-symbols:filter-list-rounded"
              className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-slate-500"
              aria-hidden="true"
            />
          </div>

          <div className="lg:col-span-2">
            <button
              type="button"
              onClick={handleResetFilter}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#EEF2F6]/80 px-4 py-2.5 text-xs font-semibold text-[#1E293B] transition hover:bg-[#E2E8F0]"
            >
              <Icon
                icon="material-symbols:refresh-rounded"
                className="size-4"
                aria-hidden="true"
              />
              <span>Reset Filter</span>
            </button>
          </div>
        </div>
      </div>

      {/* Tabel Riwayat Transaksi */}
      <div className="overflow-hidden rounded-2xl bg-white shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] border-collapse text-left">
            <thead>
              <tr className="bg-[#EEF2F6]/85 text-[11px] font-bold tracking-wider text-slate-600 uppercase">
                <th className="px-6 py-4">No. Invoice</th>
                <th className="px-4 py-4">Periode / Keterangan</th>
                <th className="px-4 py-4">Tanggal Bayar</th>
                <th className="px-4 py-4">Metode Pembayaran</th>
                <th className="px-4 py-4">Nominal Total</th>
                <th className="px-6 py-4 text-center">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredTransactions.length > 0 ? (
                filteredTransactions.map((item) => (
                  <tr
                    key={item.id}
                    className="transition-colors hover:bg-slate-50/80"
                  >
                    {/* Kolom 1: No Invoice */}
                    <td className="px-6 py-4">
                      <div className="flex items-start gap-2.5">
                        <Icon
                          icon="material-symbols:description-outline-rounded"
                          className="mt-0.5 size-4 shrink-0 text-brand"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="font-bold text-brand hover:underline">
                            <a href={`#invoice-${item.id}`}>
                              {item.invoiceNumber}
                            </a>
                          </p>
                          <p className="mt-0.5 text-[10px] font-medium text-slate-400">
                            ID: <strong className="text-slate-600">{item.trxId}</strong>
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Kolom 2: Periode / Keterangan */}
                    <td className="px-4 py-4">
                      <p className="font-bold text-[#1E293B]">
                        {item.periodTitle}
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-500">
                        {item.roomLocation}
                      </p>
                    </td>

                    {/* Kolom 3: Tanggal Bayar */}
                    <td className="px-4 py-4">
                      <p className="font-semibold text-[#1E293B]">
                        {item.paymentDate}
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-400">
                        {item.paymentTime}
                      </p>
                    </td>

                    {/* Kolom 4: Metode Pembayaran */}
                    <td className="px-4 py-4">
                      <div className="inline-flex items-center gap-2">
                        <span className="rounded bg-[#EEF2F6] px-1.5 py-0.5 text-[10px] font-extrabold text-slate-700">
                          {item.methodCode}
                        </span>
                        <span className="font-medium text-slate-700">
                          {item.methodLabel}
                        </span>
                      </div>
                    </td>

                    {/* Kolom 5: Nominal Total */}
                    <td className="px-4 py-4 font-bold text-[#1E293B]">
                      Rp {item.amount.toLocaleString('id-ID')}
                    </td>

                    {/* Kolom 6: Status */}
                    <td className="px-6 py-4 text-center">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#6EE7B7] px-3 py-1 text-[11px] font-semibold text-[#064E3B]">
                        <span className="size-1.5 rounded-full bg-[#059669]" />
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={6}
                    className="px-6 py-12 text-center text-sm text-slate-500"
                  >
                    Tidak ada transaksi yang sesuai dengan filter pencarian.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination Footer */}
      <div className="flex flex-col items-center justify-between gap-4 pt-1 text-xs text-slate-500 sm:flex-row">
        <p>Menampilkan 1 dari 12 halaman</p>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            aria-label="Halaman sebelumnya"
            className="flex size-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-400 transition hover:bg-slate-50 hover:text-[#1E293B]"
          >
            <Icon
              icon="material-symbols:chevron-left-rounded"
              className="size-4"
            />
          </button>

          {[1, 2, 3].map((page) => (
            <button
              key={page}
              type="button"
              onClick={() => setCurrentPage(page)}
              className={`flex size-8 cursor-pointer items-center justify-center rounded-lg text-xs font-semibold transition ${
                currentPage === page
                  ? 'border border-[#99F6E4] bg-[#CCFBF1] text-brand'
                  : 'border border-slate-200 bg-white text-[#1E293B] hover:bg-slate-50'
              }`}
            >
              {page}
            </button>
          ))}

          <span className="px-1.5 text-slate-400">...</span>

          <button
            type="button"
            onClick={() => setCurrentPage(99)}
            className={`flex size-8 cursor-pointer items-center justify-center rounded-lg text-xs font-semibold transition ${
              currentPage === 99
                ? 'border border-[#99F6E4] bg-[#CCFBF1] text-brand'
                : 'border border-slate-200 bg-white text-[#1E293B] hover:bg-slate-50'
            }`}
          >
            99
          </button>

          <button
            type="button"
            onClick={() => setCurrentPage((p) => p + 1)}
            aria-label="Halaman berikutnya"
            className="flex size-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-[#1E293B] transition hover:bg-slate-50"
          >
            <Icon
              icon="material-symbols:chevron-right-rounded"
              className="size-4"
            />
          </button>
        </div>
      </div>
    </section>
  );
}