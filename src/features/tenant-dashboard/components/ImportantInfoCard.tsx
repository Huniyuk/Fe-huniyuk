import { useEffect, useState, type ReactNode } from 'react';
import { Icon } from '@iconify/react';
import { Card, CardHeader } from '@/shared/components/ui/Card';
import { cn } from '@/shared/utils/cn';
import type { ImportantInfo } from '@/features/tenant-dashboard/types/tenant-dashboard.type';

type CopyStatus = 'idle' | 'copied' | 'failed';

function CopyButton({ value, label = 'Salin Sandi' }: { value: string; label?: string }) {
  const [status, setStatus] = useState<CopyStatus>('idle');

  useEffect(() => {
    if (status === 'idle') return undefined;
    const t = setTimeout(() => setStatus('idle'), 1500);
    return () => clearTimeout(t);
  }, [status]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
  };

  return (
    <button
      type="button"
      onClick={() => void copy()}
      aria-live="polite"
      className="shrink-0 rounded-sm bg-surface-mid px-2.5 py-1 text-2xs font-medium tracking-label text-body transition hover:bg-surface-high"
    >
      {status === 'copied' ? 'Tersalin!' : status === 'failed' ? 'Gagal menyalin' : label}
    </button>
  );
}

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

export function ImportantInfoCard({ info, className }: { info: ImportantInfo; className?: string }) {
  const { wifi, guestHours, security } = info;

  return (
    <Card id="informasi" aria-labelledby="informasi-title" className={cn('flex scroll-mt-24 flex-col gap-4 p-5 sm:p-6', className)}>
      <CardHeader titleId="informasi-title" icon="material-symbols:info-outline" tone="indigo" size="sm" title="Informasi Penting Kos" />

      <ul className="flex flex-col gap-3">
        <li className="flex items-center justify-between gap-3 rounded-xl bg-surface-low p-3.5">
          <div className="flex min-w-0 items-center gap-3">
            <Icon icon="material-symbols:wifi-password" className="size-6 shrink-0 text-brand" aria-hidden="true" />
            <div className="flex min-w-0 flex-col gap-1">
              <span className="text-2xs font-medium tracking-label text-muted">{wifi.label}</span>
              <code className="min-w-0 break-words font-mono text-sm font-bold tracking-button text-ink">{wifi.ssid}</code>
            </div>
          </div>
          <CopyButton value={wifi.password} />
        </li>

        <InfoItem icon="material-symbols:lock-clock-outline" iconClassName="text-sage" title={guestHours.title}>
          <p>{guestHours.description}</p>
        </InfoItem>

        <InfoItem icon="material-symbols:local-police-outline" iconClassName="text-danger" title={security.title}>
          <p>
            {security.contactName}:{' '}
            <a href={`tel:${security.phone.replace(/[\s-]/g, '')}`} className="font-bold hover:text-brand">
              {security.phone}
            </a>
          </p>
          <p>{security.note}</p>
        </InfoItem>
      </ul>
    </Card>
  );
}
