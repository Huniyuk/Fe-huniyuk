export type ComplaintStatus = 'Dalam Proses' | 'Menunggu' | 'Selesai' | 'Draf' | 'Ditolak';

export type Complaint = {
  id: string;
  title: string;
  category: string;
  categoryTone: 'teal' | 'neutral';
  status: ComplaintStatus;
  showDot?: boolean;
  description: string;
  date: string;
  metaIcon: string;
  metaText: string;
  buttonLabel: string;
  isPrimaryButton?: boolean;
  roomLabel?: string;
  rejectionReason?: string;
  managerNote?: string;
  technicianName?: string;
  completedAtText?: string;
  proofPhotoUrl?: string | null;
  proofFileName?: string;
  proofFileMeta?: string;
  workNote?: string;
};

export type ComplaintCounts = {
  processing: number;
  waiting: number;
  completed: number;
};