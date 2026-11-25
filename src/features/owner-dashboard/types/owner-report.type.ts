export type ReportStatus = 'menunggu' | 'dalam_proses' | 'selesai' | 'ditolak';

export type ReportTab = 'semua' | ReportStatus;

export interface ReportCardData {
  id: string;
  ticket: string;
  room: string;
  roomLabel: string;
  tenant: string;
  tenantPhone: string | null;
  status: ReportStatus;
  meta: { icon: string; text: string };
  priorityHigh: boolean;
  priorityLabel: string;
  category: string;
  categoryLabel: string;
  categoryIcon: string;
  title: string;
  description: string;
  note: string | null;
  technician: string | null;
  schedule: string | null;
  photos: { url: string; name: string }[];
  searchText: string;
}

export type ReportDialog = { kind: 'reject' | 'assign' | 'complete'; report: ReportCardData } | null;
