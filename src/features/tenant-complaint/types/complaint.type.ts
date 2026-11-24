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
};

export type ComplaintCounts = {
  processing: number;
  waiting: number;
  completed: number;
};
