export type MovementKind = 'checkin' | 'checkout';

export type MovementState = 'menunggu' | 'disetujui' | 'ditolak';

export type MovementTab = 'semua' | MovementKind | 'riwayat';

export interface MovementCheck {
  label: string;
  value: string;
  ok: boolean;
}

export interface MovementRequest {
  id: string;
  kind: MovementKind;
  state: MovementState;
  schedule: string;
  readiness: string;
  tenant: string;
  gender: 'Putra' | 'Putri';
  phone: string;
  room: string;
  floor: number;
  roomType: string;
  contract: string;
  checks: MovementCheck[];
  note: string | null;
}
