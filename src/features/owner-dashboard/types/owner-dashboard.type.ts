import type { BadgeTone } from '@/shared/components/ui/Badge';
import type { IconBoxTone } from '@/shared/components/ui/IconBox';

export interface Pill {
  label: string;
  tone: BadgeTone;
  dot?: boolean;
  icon?: string;
}

export type OwnerStatFooter =
  | { type: 'tag'; label: string }
  | { type: 'link'; label: string; href: string }
  | { type: 'progress'; percent: number; left: string; right: string }
  | { type: 'button'; label: string; href: string };

export interface OwnerStat {
  id: string;
  icon: string;
  tone: IconBoxTone;
  badge: Pill;
  label: string;
  value: string;
  valueClass?: string;
  note: string;
  noteIcon?: string;
  footer: OwnerStatFooter;
}

export interface ActionButton {
  label: string;
  variant: 'primary' | 'green' | 'secondary' | 'danger' | 'sage';
  icon?: string;
  intent?: 'reject' | 'assign' | 'complete';
}

export interface Incident {
  id: string;
  icon: string;
  iconClass: string;
  room: string;
  tenant: string;
  title: string;
  time: string;
  status: Pill;
  actions?: ActionButton[];
  footnote?: string;
  done?: boolean;
}

export interface Movement {
  id: string;
  tag: Pill;
  time: string;
  timeEmphasis?: boolean;
  name: string;
  room: string;
  chip?: Pill;
  note?: string;
  footerNote?: { icon: string; label: string };
  actions?: ActionButton[];
  status?: string;
  done?: boolean;
}
