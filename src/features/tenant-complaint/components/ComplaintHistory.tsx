import { useMemo, useState } from 'react';
import { Icon } from '@iconify/react';
import { Card } from '@/shared/components/ui/Card';
import { complaints } from '@/features/tenant-complaint/data/tenant-complaints.mock';
import { ComplaintCard } from './ComplaintCard';

type FilterStatus = 'Semua' | 'Dalam Proses' | 'Selesai';

const tabs: { label: FilterStatus; count: number }[] = [
  { label: 'Semua', count: 5 },
  { label: 'Dalam Proses', count: 2 },
  { label: 'Selesai', count: 3 },
];

export function ComplaintHistory() {
  const [activeTab, setActiveTab] = useState<FilterStatus>('Semua');
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState<number>(1);

  const filteredComplaints = useMemo(() => {
    return complaints.filter((complaint) => {
      const matchesTab =
        activeTab === 'Semua' ||
        (activeTab === 'Dalam Proses'
          ? complaint.status === 'Dalam Proses' || complaint.status === 'Menunggu'
          : complaint.status === 'Selesai');

      const keyword = search.toLowerCase();

      const matchesSearch =
        complaint.title.toLowerCase().includes(keyword) ||
        complaint.id.toLowerCase().includes(keyword) ||
        complaint.category.toLowerCase().includes(keyword);

      return matchesTab && matchesSearch;
    });
  }, [activeTab, search]);

  const handleTabChange = (tab: FilterStatus) => {
    setActiveTab(tab);
    setCurrentPage(1);
  };

  const handleSearch = (value: string) => {
    setSearch(value);
    setCurrentPage(1);
  };

  return (
    <section className="flex flex-col gap-5">
      {/* Bar Filter Tabs & Pencarian */}
      <Card className="flex flex-col justify-between gap-3 rounded-2xl p-3.5 sm:flex-row sm:items-center">
        <div className="inline-flex items-center self-start rounded-xl bg-surface-high p-1">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.label;
            return (
              <button
                key={tab.label}
                type="button"
                onClick={() => handleTabChange(tab.label)}
                className={`cursor-pointer rounded-lg px-4 py-1.5 text-xs transition ${
                  isActive
                    ? 'bg-white font-bold text-brand shadow-xs'
                    : 'font-medium text-muted hover:text-ink'
                }`}
              >
                {tab.label} ({tab.count})
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-64">
          <Icon
            icon="material-symbols:search-rounded"
            className="absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            type="text"
            value={search}
            onChange={(event) => handleSearch(event.target.value)}
            placeholder="Cari tiket / kata kunci..."
            className="w-full rounded-xl border border-transparent bg-surface-high py-2 pr-3.5 pl-9 text-xs text-ink outline-none transition placeholder:text-muted focus:border-brand/40 focus:bg-white"
          />
        </div>
      </Card>

      {/* Daftar Kartu Tiket */}
      <div className="flex flex-col gap-4">
        {filteredComplaints.length > 0 ? (
          filteredComplaints.map((complaint) => (
            <ComplaintCard key={complaint.id} complaint={complaint} />
          ))
        ) : (
          <Card className="flex flex-col items-center justify-center rounded-2xl py-12 text-center">
            <Icon
              icon="material-symbols:search-off"
              className="size-12 text-muted"
              aria-hidden="true"
            />
            <p className="mt-3 font-semibold text-ink">
              Laporan tidak ditemukan
            </p>
            <p className="mt-1 text-sm text-muted">
              Coba gunakan kata kunci atau filter lainnya.
            </p>
          </Card>
        )}
      </div>

      {/* Pagination Footer */}
      <div className="flex flex-col items-center justify-between gap-4 pt-2 text-xs text-muted sm:flex-row">
        <p>Menampilkan 1 dari 12 halaman</p>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
            aria-label="Halaman sebelumnya"
            className="flex size-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-white text-muted transition hover:bg-surface-high hover:text-ink"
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
                  : 'border border-border bg-white text-ink hover:bg-surface-high'
              }`}
            >
              {page}
            </button>
          ))}

          <span className="px-1.5 text-muted">...</span>

          <button
            type="button"
            onClick={() => setCurrentPage(99)}
            className={`flex size-8 cursor-pointer items-center justify-center rounded-lg text-xs font-semibold transition ${
              currentPage === 99
                ? 'border border-[#99F6E4] bg-[#CCFBF1] text-brand'
                : 'border border-border bg-white text-ink hover:bg-surface-high'
            }`}
          >
            99
          </button>

          <button
            type="button"
            onClick={() => setCurrentPage((page) => page + 1)}
            aria-label="Halaman berikutnya"
            className="flex size-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-white text-ink transition hover:bg-surface-high"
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