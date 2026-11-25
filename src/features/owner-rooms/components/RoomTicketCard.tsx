import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { PATHS } from '@/shared/config/paths';
import type { RoomTicket } from '@/features/owner-rooms/types/room.type';

export function RoomTicketCard({ ticket, tenant }: { ticket: RoomTicket; tenant: string | null }) {
  return (
    <section aria-labelledby="ticket-title" className="flex flex-col gap-4 rounded-2xl border border-danger-soft bg-white p-5 shadow-xs">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-danger-soft px-2.5 py-0.5 text-2xs font-semibold text-danger-ink">Tiket #{ticket.code}</span>
        <span className="text-2xs font-semibold text-body">Urgensi: {ticket.urgency}</span>
        <span className="ml-auto rounded-full bg-aqua/60 px-2.5 py-0.5 text-2xs font-semibold text-on-aqua">Teknisi Dijadwalkan</span>
      </div>
      <div>
        <h2 id="ticket-title" className="text-lg font-bold text-ink">
          {ticket.title}
        </h2>
        <p className="text-xs text-muted">
          {ticket.reportedAt} oleh <b className="text-body">{tenant ?? 'Penghuni'}</b> (Penghuni)
        </p>
      </div>
      <div className="rounded-xl bg-surface-low p-4">
        <p className="text-2xs font-bold tracking-label text-body">DETAIL KELUHAN PENGHUNI:</p>
        <p className="mt-1 text-sm text-ink">“{ticket.complaint}”</p>
      </div>
      <dl className="grid gap-3 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-2xs text-muted">Teknisi Bertugas:</dt>
          <dd className="font-semibold text-ink">{ticket.technician}</dd>
        </div>
        <div>
          <dt className="text-2xs text-muted">Jadwal Perbaikan:</dt>
          <dd className="font-semibold text-ink">{ticket.schedule}</dd>
          <dd className="text-2xs text-body">Kunci cadangan dipegang penjaga</dd>
        </div>
      </dl>
      <div className="flex flex-wrap justify-end gap-2">
        <Link to={PATHS.ownerReports} className="flex items-center gap-1.5 rounded-lg bg-brand px-3.5 py-2 text-xs font-semibold text-white hover:brightness-110">
          <Icon icon="material-symbols:check-circle-outline" className="size-4" aria-hidden="true" />
          Kelola di Laporan Kerusakan
        </Link>
      </div>
    </section>
  );
}
