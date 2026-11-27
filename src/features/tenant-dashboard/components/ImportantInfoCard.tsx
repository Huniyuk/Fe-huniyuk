import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { Card, CardHeader } from '@/shared/components/ui/Card';
import { kosDetailPath } from '@/shared/config/paths';
import { cn } from '@/shared/utils/cn';
import type { ImportantInfo } from '@/features/tenant-dashboard/types/tenant-dashboard.type';

interface InfoItemProps {
  icon: string;
  iconClassName: string;
  title: string;
  children: ReactNode;
}

function InfoItem({ icon, iconClassName, title, children }: InfoItemProps) {
  return (
    <li className="flex min-w-0 items-start gap-3 rounded-xl bg-surface-low p-3.5">
      <Icon icon={icon} className={cn('mt-0.5 size-5 shrink-0', iconClassName)} aria-hidden="true" />
      <div className="flex min-w-0 flex-col gap-0.5">
        <h3 className="text-sm font-semibold tracking-button text-ink">{title}</h3>
        <div className="min-w-0 break-words text-sm text-muted">{children}</div>
      </div>
    </li>
  );
}

export function ImportantInfoCard({ info, className }: { info: ImportantInfo | null; className?: string }) {
  return (
    <Card id="informasi" aria-labelledby="informasi-title" className={cn('flex scroll-mt-24 flex-col gap-4 p-5 sm:p-6', className)}>
      <CardHeader titleId="informasi-title" icon="material-symbols:info-outline" tone="indigo" size="sm" title="Informasi Penting Kos" />

      {info ? (
        <>
          <ul className="flex flex-col gap-3">
            <InfoItem icon="material-symbols:home-work-outline" iconClassName="text-brand" title={info.kosName}>
              <p>{info.address}</p>
            </InfoItem>
            {info.description && (
              <InfoItem icon="material-symbols:description-outline" iconClassName="text-sage" title="Tentang Kos">
                <p className="line-clamp-4">{info.description}</p>
              </InfoItem>
            )}
          </ul>
          <Link to={kosDetailPath(info.kosId)} className="flex items-center justify-center gap-1.5 rounded-xl border border-brand px-4 py-2.5 text-sm font-semibold text-brand transition hover:bg-brand/5">
            Lihat Detail Kos
            <Icon icon="material-symbols:chevron-right" className="size-4" aria-hidden="true" />
          </Link>
        </>
      ) : (
        <p className="rounded-xl bg-surface-low p-4 text-sm text-muted">
          Informasi kos akan tampil di sini setelah Anda menempati kos aktif.
        </p>
      )}
    </Card>
  );
}
