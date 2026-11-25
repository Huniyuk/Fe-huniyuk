export type RoomStatus = 'terisi' | 'kosong' | 'perbaikan';

export type RoomStatusFilter = 'semua' | 'terisi' | 'kosong' | 'tiket';

export type RoomSort = 'nomor-asc' | 'nomor-desc' | 'harga-asc' | 'harga-desc';

export interface RoomTenant {
  name: string;
  phone: string;
  email: string;
  paid: boolean;
}

export interface RoomTicket {
  code: string;
  title: string;
  urgency: string;
  complaint: string;
  reportedAt: string;
  technician: string;
  schedule: string;
}

export interface Room {
  id: string;
  number: string;
  name: string;
  floor: number;
  building: string;
  size: number;
  feature: string;
  status: RoomStatus;
  price: number;
  facilities: string[];
  tenant: RoomTenant | null;
  leaseStart: string | null;
  leaseEnd: string | null;
  ticket: RoomTicket | null;
}

export interface RoomInventoryItem {
  name: string;
  note: string;
  icon: string;
}

export interface RoomDetail extends Room {
  unitCode: string;
  address: string;
  capacity: string;
  condition: string;
  photos: { label: string; url: string }[];
  inventory: RoomInventoryItem[];
}

export interface NewRoomPayload {
  name: string;
  floor: number;
  building: string;
  type: string;
  status: RoomStatus;
  price: number;
  facilities: string[];
}
