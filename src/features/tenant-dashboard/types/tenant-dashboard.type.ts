import type { BadgeTone } from '@/shared/components/ui/Badge';
import type { IconBoxTone } from '@/shared/components/ui/IconBox';

export interface StatBadge {
  label: string;
  tone: BadgeTone;
  dot?: boolean;
  weight?: 'medium' | 'semibold' | 'bold';
}

export type StatFooter =
  | { type: 'tag'; label: string }
  | { type: 'progress'; percent: number; caption: string; link: { label: string; href: string } }
  | { type: 'link'; label: string; href: string; icon: string; bold?: boolean };

export interface StatItem {
  id: string;
  icon: string;
  tone: IconBoxTone;
  badge?: StatBadge;
  meta?: string;
  label: string;
  /** Teks nilai, atau `amount` (rupiah) bila nilainya uang. */
  value?: string;
  amount?: number;
  valueSize: 'md' | 'lg';
  highlight?: boolean;
  description: string;
  footer: StatFooter;
}

export interface Facility {
  icon: string;
  label: string;
}

export interface RoomDetail {
  number: string;
  photo: string;
  photoAlt: string;
  verifiedLabel: string;
  category: string;
  name: string;
  address: string;
  facilities: Facility[];
  manager: {
    initials: string;
    name: string;
    phone: string;
    hours: string;
    whatsapp: string;
  };
}

interface ActivityBase {
  id: string;
  icon: string;
  tone: IconBoxTone;
  title: string;
  time: string;
  description: string;
}

export type ActivityItem =
  | (ActivityBase & { status: { label: string; tone: BadgeTone } })
  | (ActivityBase & { amount: number; amountNote: string });

export interface Bill {
  period: string;
  dueLabel: string;
  items: { label: string; amount: number }[];
  paymentMethods: string[];
  note: string;
}

export interface ImportantInfo {
  wifi: { label: string; ssid: string; password: string };
  guestHours: { title: string; description: string };
  security: { title: string; contactName: string; phone: string; note: string };
}
