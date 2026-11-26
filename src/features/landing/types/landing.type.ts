export interface NavLink {
  label: string;
  href: string;
}

export interface HeroMetric {
  icon: string;
  tone: string;
  value: string;
  label: string;
}

export type Accent = 'brand' | 'green' | 'light' | 'sage';

export interface Advantage {
  title: string;
  description: string;
  icon: string;
  iconClassName?: string;
  badge: string;
  accent: Accent;
}

export interface RentStep {
  title: string;
  description: string;
  icon: string;
  accent: Accent;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface CategoryMeta {
  match: RegExp;
  description: string;
  icon: string;
  tone: string;
  accent: 'brand' | 'green';
}
