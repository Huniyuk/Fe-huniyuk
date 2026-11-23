export interface HeaderUser {
  fullName: string;
  firstName: string;
  avatarUrl: string | null;
  roleBadge?: string;
}

export interface NavItem {
  label: string;
  href: string;
  active?: boolean;
}

export interface FooterLink {
  label: string;
  href: string;
}
