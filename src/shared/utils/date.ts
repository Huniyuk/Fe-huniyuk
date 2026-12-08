const pad = (n: number) => String(n).padStart(2, '0');

export function todayIso() {
  const d = new Date();
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function addDaysIso(iso: string, days: number) {
  const d = new Date(`${iso}T00:00:00`);
  d.setDate(d.getDate() + days);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function parseDate(value: string | null | undefined): Date | null {
  if (!value) return null;
  const normalized = /^\d{4}-\d{2}-\d{2}$/.test(value) ? `${value}T00:00:00` : value.replace(/^(\d{4}-\d{2}-\d{2})\s+/, '$1T');
  const d = new Date(normalized);
  return Number.isNaN(d.getTime()) ? null : d;
}

const LONG = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
const SHORT = new Intl.DateTimeFormat('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
const TIME = new Intl.DateTimeFormat('id-ID', { hour: '2-digit', minute: '2-digit', hour12: false });
const MONTH_YEAR = new Intl.DateTimeFormat('id-ID', { month: 'long', year: 'numeric' });

export const formatDateLong = (value: string | null | undefined) => {
  const d = parseDate(value);
  return d ? LONG.format(d) : null;
};

export const formatDateShort = (value: string | null | undefined) => {
  const d = parseDate(value);
  return d ? SHORT.format(d) : null;
};

export const formatTime = (value: string | null | undefined) => {
  const d = parseDate(value);
  return d && /[T ]\d{2}:\d{2}/.test(value ?? '') ? `${TIME.format(d).replace('.', ':')} WIB` : null;
};

export const formatMonthYear = (value: string | null | undefined) => {
  const d = parseDate(value);
  return d ? MONTH_YEAR.format(d) : null;
};

export const yearOf = (value: string | null | undefined) => parseDate(value)?.getFullYear() ?? null;

export function daysUntil(value: string | null | undefined): number | null {
  const d = parseDate(value);
  if (!d) return null;
  const today = new Date(`${todayIso()}T00:00:00`);
  const target = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  return Math.round((target.getTime() - today.getTime()) / 86_400_000);
}

export function timeAgo(value: string | null | undefined): string | null {
  const d = parseDate(value);
  if (!d) return null;
  const minutes = Math.round((Date.now() - d.getTime()) / 60_000);
  if (minutes < 1) return 'Baru saja';
  if (minutes < 60) return `${minutes} menit yang lalu`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours} jam yang lalu`;
  const days = Math.round(hours / 24);
  if (days === 1) return `Kemarin, ${formatTime(value) ?? ''}`.trim().replace(/,$/, '');
  if (days < 7) return `${days} hari yang lalu`;
  return formatDateLong(value);
}
