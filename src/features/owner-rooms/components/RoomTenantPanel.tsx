import { Icon } from '@iconify/react';
import { formatDateLong } from '@/shared/utils/date';
import { formatRupiah } from '@/shared/utils/format-currency';
import type { RoomDetail } from '@/features/owner-rooms/types/room.type';
import { waLink } from '@/shared/utils/whatsapp';

function progress(start: string | null, end: string | null) {
  if (!start || !end) return 0;
  const s = new Date(start).getTime();
  const e = new Date(end).getTime();
  return Math.round(Math.min(1, Math.max(0, (Date.now() - s) / (e - s))) * 100);
}

export function RoomTenantPanel({ room }: { room: RoomDetail }) {
  const t = room.tenant;
  if (!t) {
    return (
      <section className="flex flex-col items-center gap-2 rounded-2xl bg-white p-6 text-center shadow-xs">
        <Icon icon="material-symbols:meeting-room-outline" className="size-10 text-brand" aria-hidden="true" />
        <p className="font-semibold text-ink">Kamar belum berpenghuni</p>
        <p className="text-xs text-body">Unit siap huni dan tampil di katalog untuk calon penyewa.</p>
      </section>
    );
  }
  const pct = progress(room.leaseStart, room.leaseEnd);

  return (
    <>
      <section aria-labelledby="tenant-title" className="flex flex-col gap-4 rounded-2xl bg-white p-5 shadow-xs">
        <h2 id="tenant-title" className="font-bold text-ink">
          Profil Penghuni Saat Ini
        </h2>
        <div>
          <p className="font-semibold text-ink">{t.name}</p>
          <span className="rounded-full bg-mint-bright/60 px-2 py-0.5 text-2xs font-semibold text-on-mint">Penyewa Utama</span>
        </div>
        <dl className="flex flex-col gap-2 text-sm">
          <div>
            <dt className="text-2xs text-muted">No. Ponsel Utama</dt>
            <dd className="font-medium text-ink">{t.phone}</dd>
          </div>
          <div>
            <dt className="text-2xs text-muted">Email Akun</dt>
            <dd className="font-medium break-all text-ink">{t.email}</dd>
          </div>
        </dl>
        <a href={waLink(t.phone)} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-xl bg-brand-green px-4 py-2.5 text-sm font-semibold text-white hover:brightness-110">
          <Icon icon="ic:baseline-whatsapp" className="size-5" aria-hidden="true" />
          Kirim WhatsApp ke {t.name.split(' ')[0]}
        </a>
      </section>

      <section aria-labelledby="contract-title" className="flex flex-col gap-4 rounded-2xl bg-white p-5 shadow-xs">
        <h2 id="contract-title" className="font-bold text-ink">
          Status Kontrak & Finansial
        </h2>
        <div>
          <div className="flex justify-between text-2xs text-body">
            <span>Mulai: {formatDateLong(room.leaseStart)}</span>
            <span>Selesai: {formatDateLong(room.leaseEnd)}</span>
          </div>
          <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-surface-mid" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Progres kontrak">
            <div className="h-full rounded-full bg-brand" style={{ width: `${pct}%` }} />
          </div>
          <p className="mt-1 text-2xs font-semibold text-brand">{pct}% Berjalan</p>
        </div>
        <div className="flex items-center justify-between rounded-xl bg-surface-low px-4 py-3">
          <div>
            <p className="text-2xs text-muted">Bulan Berjalan</p>
            <p className="text-sm font-semibold text-ink">Tagihan: {formatRupiah(room.price)}</p>
          </div>
          <span className={t.paid ? 'rounded-full bg-mint-bright/60 px-2.5 py-0.5 text-2xs font-bold text-on-mint' : 'rounded-full bg-danger-soft px-2.5 py-0.5 text-2xs font-bold text-danger-ink'}>
            {t.paid ? 'LUNAS' : 'BELUM BAYAR'}
          </span>
        </div>
      </section>
    </>
  );
}
