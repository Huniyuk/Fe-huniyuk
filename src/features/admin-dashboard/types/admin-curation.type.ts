export type CurationStatus = 'menunggu' | 'terverifikasi' | 'revisi' | 'ditolak';

export type CurationDecision = 'terverifikasi' | 'perlu_revisi' | 'ditolak';

export interface CurationCheck {
  label: string;
  ok: boolean;
}

export interface CurationRowData {
  id: string;
  name: string;
  photo: string | null;
  type: string;
  rooms: number;
  address: string;
  city: string;
  owner: string;
  ownerNote: string;
  checks: CurationCheck[];
  complete: boolean;
  status: CurationStatus;
  note: string | null;
  price: number | null;
  description: string;
  facilities: string[];
  searchText: string;
}

export interface CurationFilters {
  type: string;
  kelayakan: '' | 'lengkap' | 'belum';
  eligibilityStatus: '' | 'layak' | 'revisi' | 'tidak_layak';
  docCompleteness: '' | 'lengkap' | 'belum';
  photoCompleteness: '' | 'lengkap' | 'revisi';
  city: string;
}