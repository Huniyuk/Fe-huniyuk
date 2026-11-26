import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { toast } from 'sonner';
import { Card } from '@/shared/components/ui/Card';
import { PATHS } from '@/shared/config/paths';
import { cn } from '@/shared/utils/cn';
import type { Complaint } from '@/features/tenant-complaint/types/complaint.type';
import { ComplaintCard } from '@/features/tenant-complaint/components/ComplaintCard';
import { ComplaintDetailModal } from '@/features/tenant-complaint/components/ComplaintDetailModal';
import { MotionGroup } from '@/shared/components/motion/MotionGroup';
import { MotionItem } from '@/shared/components/motion/MotionItem';

type FilterStatus = 'Semua' | 'Dalam Proses' | 'Selesai';

const PAGE_SIZE = 10;
const pageBtn = 'flex size-8 cursor-pointer items-center justify-center rounded-lg text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-40';

const inTab = (c: Complaint, tab: FilterStatus) =>
  tab === 'Semua' || (tab === 'Dalam Proses' ? c.status === 'Dalam Proses' || c.status === 'Menunggu' : c.status === 'Selesai');

export function ComplaintHistory({ complaints }: { complaints: Complaint[] }) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<FilterStatus>('Semua');
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);

  const tabs: { label: FilterStatus; count: number }[] = (['Semua', 'Dalam Proses', 'Selesai'] as const).map((label) => ({
    label,
    count: complaints.filter((c) => inTab(c, label)).length,
  }));

  const filteredComplaints = useMemo(() => {
    const keyword = search.toLowerCase();
    return complaints.filter(
      (c) => inTab(c, activeTab) && (c.title.toLowerCase().includes(keyword) || c.id.toLowerCase().includes(keyword) || c.category.toLowerCase().includes(keyword)),
    );
  }, [complaints, activeTab, search]);

  const lastPage = Math.max(1, Math.ceil(filteredComplaints.length / PAGE_SIZE));
  const page = Math.min(currentPage, lastPage);
  const pageItems = filteredComplaints.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <section className="flex flex-col gap-5">
      <Card className="flex flex-col justify-between gap-3 rounded-2xl p-3.5 sm:flex-row sm:items-center">
        <div className="inline-flex flex-wrap items-center self-start rounded-xl bg-surface-high p-1">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.label;
            return (
              <button
                key={tab.label}
                type="button"
                onClick={() => {
                  setActiveTab(tab.label);
                  setCurrentPage(1);
                }}
                className={cn(
                  'cursor-pointer rounded-lg px-4 py-1.5 text-xs transition',
                  isActive ? 'bg-white font-bold text-brand shadow-xs' : 'font-medium text-muted hover:text-ink',
                )}
              >
                {tab.label} ({tab.count})
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-64">
          <Icon icon="material-symbols:search-rounded" className="absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />
          <input
            type="text"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setCurrentPage(1);
            }}
            placeholder="Cari tiket / kata kunci..."
            className="w-full rounded-xl border border-transparent bg-surface-high py-2 pr-3.5 pl-9 text-xs text-ink outline-none transition placeholder:text-muted focus:border-brand/40 focus:bg-white"
          />
        </div>
      </Card>

      <MotionGroup className="flex flex-col gap-4">
        {pageItems.length > 0 ? (
          pageItems.map((complaint, i) => (
            <MotionItem key={`${page}-${complaint.id}`} index={i} hover>
              <ComplaintCard complaint={complaint} onSelect={setSelectedComplaint} />
            </MotionItem>
          ))
        ) : (
          <Card className="flex flex-col items-center justify-center rounded-2xl py-12 text-center">
            <Icon icon="material-symbols:search-off" className="size-12 text-muted" aria-hidden="true" />
            <p className="mt-3 font-semibold text-ink">{complaints.length === 0 ? 'Belum ada laporan' : 'Laporan tidak ditemukan'}</p>
            <p className="mt-1 text-sm text-muted">
              {complaints.length === 0 ? 'Laporan kerusakan yang Anda buat akan muncul di sini.' : 'Coba gunakan kata kunci atau filter lainnya.'}
            </p>
          </Card>
        )}
      </MotionGroup>

      {lastPage > 1 && (
        <div className="flex flex-col items-center justify-between gap-4 pt-2 text-xs text-muted sm:flex-row">
          <p>
            Menampilkan halaman {page} dari {lastPage}
          </p>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setCurrentPage(page - 1)}
              aria-label="Halaman sebelumnya"
              className={cn(pageBtn, 'border border-border bg-white text-muted hover:bg-surface-high hover:text-ink')}
            >
              <Icon icon="material-symbols:chevron-left-rounded" className="size-4" />
            </button>
            {Array.from({ length: lastPage }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                type="button"
                aria-current={p === page ? 'page' : undefined}
                onClick={() => setCurrentPage(p)}
                className={cn(
                  pageBtn,
                  p === page ? 'border border-[#99F6E4] bg-[#CCFBF1] text-brand' : 'border border-border bg-white text-ink hover:bg-surface-high',
                )}
              >
                {p}
              </button>
            ))}
            <button
              type="button"
              disabled={page >= lastPage}
              onClick={() => setCurrentPage(page + 1)}
              aria-label="Halaman berikutnya"
              className={cn(pageBtn, 'border border-border bg-white text-ink hover:bg-surface-high')}
            >
              <Icon icon="material-symbols:chevron-right-rounded" className="size-4" />
            </button>
          </div>
        </div>
      )}

      <ComplaintDetailModal
        complaint={selectedComplaint}
        onClose={() => setSelectedComplaint(null)}
        onContactManager={() => navigate(PATHS.contact)}
        onReviewConfirm={(item) => toast.success(`Konfirmasi & ulasan untuk Tiket #${item.id} berhasil dicatat.`)}
      />
    </section>
  );
}