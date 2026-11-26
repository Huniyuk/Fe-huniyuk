import { Icon } from '@iconify/react';
import { Card } from '@/shared/components/ui/Card';
import type { Complaint } from '@/features/tenant-complaint/types/complaint.type';

interface ComplaintCardProps {
  complaint: Complaint;
  onSelect?: (complaint: Complaint) => void;
}

export function ComplaintCard({ complaint, onSelect }: ComplaintCardProps) {
  return (
    <Card className="flex flex-col justify-between gap-4 rounded-2xl px-6 py-5 sm:flex-row sm:items-center">
      <div className="min-w-0 space-y-2">
        {/* Baris atas: Nomor Tiket & Badges */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-ink">
            Tiket #{complaint.id}
          </span>

          {complaint.showDot && (
            <span className="inline-flex items-center justify-center rounded-full bg-[#A7F3D0]/70 px-2.5 py-1">
              <span className="size-1.5 rounded-full bg-[#10B981]" />
            </span>
          )}

          {complaint.status === 'Selesai' && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#6EE7B7]/45 px-2.5 py-0.5 text-[11px] font-semibold text-[#059669]">
              <Icon
                icon="material-symbols:done-all"
                className="size-3.5"
                aria-hidden="true"
              />
              Selesai
            </span>
          )}

          <span
            className={`rounded-full px-3 py-0.5 text-[11px] font-semibold ${
              complaint.categoryTone === 'teal'
                ? 'bg-[#7BF5E2] text-[#042F2E]'
                : 'bg-surface-high text-ink/80'
            }`}
          >
            {complaint.category}
          </span>

          {complaint.status === 'Menunggu' && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-[11px] font-semibold text-[#D97706]">
              <Icon
                icon="material-symbols:autorenew"
                className="size-3.5"
                aria-hidden="true"
              />
              Menunggu
            </span>
          )}

          {complaint.status === 'Draf' && (
            <span className="inline-flex items-center gap-1 rounded-full bg-surface-high px-2.5 py-0.5 text-[11px] font-semibold text-body">
              <Icon icon="material-symbols:edit-note-outline" className="size-3.5" aria-hidden="true" />
              Draf
            </span>
          )}

          {complaint.status === 'Ditolak' && (
            <span className="inline-flex items-center gap-1 rounded-full bg-danger-soft px-2.5 py-0.5 text-[11px] font-semibold text-danger-ink">
              <Icon icon="material-symbols:block" className="size-3.5" aria-hidden="true" />
              Ditolak
            </span>
          )}
        </div>

        {/* Judul tiket */}
        <h3 className="text-[17px] font-bold text-ink">{complaint.title}</h3>

        {/* Deskripsi keluhan */}
        <p className="text-[13px] leading-relaxed text-muted">
          {complaint.description}
        </p>

        {/* Baris metadata bawah */}
        <div className="flex flex-wrap items-center gap-4 pt-1 text-xs">
          <span className="inline-flex items-center gap-1.5 text-muted">
            <Icon
              icon="material-symbols:calendar-today-outline"
              className="size-3.5"
              aria-hidden="true"
            />
            {complaint.date}
          </span>

          <span className="inline-flex items-center gap-1.5 font-semibold text-brand">
            <Icon
              icon={complaint.metaIcon}
              className="size-4"
              aria-hidden="true"
            />
            {complaint.metaText}
          </span>
        </div>
      </div>

      {/* Tombol aksi kanan */}
      <div className="shrink-0 self-start sm:self-center">
        <button
          type="button"
          onClick={() => onSelect?.(complaint)}
          className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
            complaint.isPrimaryButton
              ? 'bg-brand text-white hover:opacity-90'
              : 'bg-surface-high text-ink/80 hover:bg-border'
          }`}
        >
          <span>{complaint.buttonLabel}</span>
          <Icon
            icon="material-symbols:arrow-forward-rounded"
            className="size-4"
            aria-hidden="true"
          />
        </button>
      </div>
    </Card>
  );
}