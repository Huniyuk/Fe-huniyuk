import type { ReactNode } from 'react';
import { Icon } from '@iconify/react';
import { SafeImage } from '@/shared/components/ui/SafeImage';
import type { Complaint } from '@/features/tenant-complaint/types/complaint.type';

const boxClass = 'rounded-2xl border p-4 text-xs leading-relaxed text-body';

function Block({ title, badge, children }: { title: string; badge?: string | false; children: ReactNode }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-[11px] font-extrabold tracking-wider text-muted uppercase">{title}</h3>
        {badge && <span className="rounded-full bg-brand/10 px-2.5 py-0.5 text-[11px] font-bold text-brand">{badge}</span>}
      </div>
      {children}
    </div>
  );
}

function Rejection({ text }: { text?: string }) {
  const content = text?.trim();
  if (!content) return <span className="text-muted">Pengelola belum menuliskan alasan penolakan.</span>;
  const separator = content.includes('—') ? '—' : content.includes(' - ') ? ' - ' : null;
  if (!separator) return <span>{content}</span>;
  const [lead, ...rest] = content.split(separator);
  return (
    <>
      <strong className="font-bold text-ink">{lead.trim()}</strong> {separator.trim()} {rest.join(separator).trim()}
    </>
  );
}

export function ComplaintRejectedBody({ complaint }: { complaint: Complaint }) {
  return (
    <>
      <Block title="Alasan Penolakan">
        <div className={`${boxClass} border-danger/25 bg-danger-soft/45`}>
          <Rejection text={complaint.rejectionReason} />
        </div>
      </Block>
      {complaint.managerNote && (
        <Block title="Catatan dari Pengelola">
          <div className={`${boxClass} border-line bg-surface-mid/45`}>{complaint.managerNote}</div>
        </Block>
      )}
    </>
  );
}

export function ComplaintDoneBody({ complaint }: { complaint: Complaint }) {
  const photo = complaint.proofPhotoUrl || null;
  return (
    <>
      <Block title="Bukti Foto Hasil Perbaikan" badge={Boolean(photo) && '1 Foto Terunggah'}>
        <div className="relative h-48 overflow-hidden rounded-2xl bg-surface-mid sm:h-52">
          <SafeImage
            src={photo}
            alt={`Bukti perbaikan ${complaint.title}`}
            className="size-full object-cover"
            fallback={<div className="flex size-full items-center justify-center text-xs text-muted">Belum ada foto hasil perbaikan</div>}
          />
          {photo && (
            <>
              <div className="absolute inset-x-0 top-0 flex flex-wrap items-center justify-between gap-2 p-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-black/75 px-3 py-1 text-[10px] font-bold tracking-wide text-emerald-400 uppercase backdrop-blur-xs">
                  <span className="size-1.5 rounded-full bg-emerald-400" />
                  Selesai - {complaint.technicianName}
                </span>
                <span className="rounded-lg bg-black/70 px-2.5 py-1 text-[10px] font-semibold text-white/95 backdrop-blur-xs">{complaint.completedAtText}</span>
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-4 pt-6 pb-3 text-white">
                <p className="flex items-center gap-1.5 text-xs font-bold">
                  <Icon icon="material-symbols:image-outline" className="size-4 text-emerald-400" aria-hidden="true" />
                  {complaint.proofFileName}
                </p>
                <p className="mt-0.5 text-[11px] text-white/80">{complaint.proofFileMeta}</p>
              </div>
            </>
          )}
        </div>
      </Block>
      <Block title="Keterangan Pengerjaan">
        <div className={`${boxClass} border-line bg-surface-mid/45`}>{complaint.workNote}</div>
      </Block>
    </>
  );
}
