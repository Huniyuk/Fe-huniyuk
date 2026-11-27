import { useQuery } from '@tanstack/react-query';
import { checkinApi } from '@/features/owner-checkin/api/checkin.api';
import { checkinKeys } from '@/features/owner-checkin/api/checkin.keys';
import type { MovementRequest } from '@/features/owner-checkin';
import type { Movement } from '@/features/owner-dashboard/types/owner-dashboard.type';

const LIMIT = 3;

function toMovement(m: MovementRequest): Movement {
  const isIn = m.kind === 'checkin';
  const room = [m.room && `Kamar ${m.room}`, m.roomType, m.kosName].filter(Boolean).join(' • ');
  const payment = m.checks[0];
  return {
    id: m.id,
    tag: isIn
      ? m.state === 'menunggu'
        ? { label: 'Menunggu Persetujuan', tone: 'success', icon: 'material-symbols:login' }
        : { label: 'Check-in Disetujui', tone: 'aqua', icon: 'material-symbols:check-circle-outline' }
      : { label: 'Check-out Terjadwal', tone: 'sage', icon: 'material-symbols:logout' },
    time: m.schedule,
    timeEmphasis: m.state === 'menunggu',
    name: m.tenant,
    room,
    chip: payment ? { label: payment.value, tone: payment.ok ? 'successSoft' : 'neutral', icon: 'material-symbols:payments-outline' } : undefined,
    footerNote: { icon: 'material-symbols:assignment-outline', label: m.contract },
    done: m.state === 'disetujui',
  };
}

export function useOwnerMovements() {
  const query = useQuery({ queryKey: checkinKeys.list(), queryFn: checkinApi.list });
  const list = query.data ?? [];
  const active = list.filter((m) => m.state === 'menunggu' || m.state === 'terjadwal');
  const recent = list.filter((m) => m.kind === 'checkin' && m.state === 'disetujui');
  return {
    movements: [...active, ...recent].slice(0, LIMIT).map(toMovement),
    loading: query.isPending,
    error: query.error,
  };
}
