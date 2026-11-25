import type { Room, RoomDetail, RoomInventoryItem } from '@/features/owner-rooms/types/room.type';

const TENANTS = [
  { name: 'Dimas Prasetyo', phone: '+62 812-7721-9081', email: 'dimas.prasetyo@mail.com' },
  { name: 'Sarah Wijaya', phone: '+62 813-1102-4471', email: 'sarah.w@mail.com' },
  { name: 'Rizky Maulana', phone: '+62 857-2210-9932', email: 'rizky.m@mail.com' },
  { name: 'Bagas Wicaksono', phone: '+62 811-3345-1209', email: 'bagas.w@mail.com' },
  { name: 'Nadia Putri', phone: '+62 878-5512-0087', email: 'nadia.p@mail.com' },
];

const TYPES = [
  { name: 'Deluxe Garden', feature: 'Jendela Hadap Taman', size: 14, price: 2450000 },
  { name: 'Deluxe Balcony', feature: 'Balkon Menghadap Barat', size: 16, price: 2600000 },
  { name: 'Superior', feature: 'KM Dalam & AC', size: 12, price: 1950000 },
  { name: 'Standard', feature: 'Kipas Angin & KM Luar', size: 10, price: 1450000 },
];

const FACILITIES = ['AC', 'Kamar Mandi Dalam', 'WiFi Cepat', 'Water Heater', 'Lemari', 'Meja Belajar'];

function build(): Room[] {
  const rooms: Room[] = [];
  for (let floor = 1; floor <= 3; floor++) {
    for (let n = 1; n <= 8; n++) {
      const i = rooms.length;
      const type = TYPES[i % TYPES.length];
      const number = `${floor}${String(n).padStart(2, '0')}`;
      const vacant = i % 7 === 3;
      const ticket = i % 9 === 1;
      const tenant = vacant ? null : { ...TENANTS[i % TENANTS.length], paid: i % 5 !== 2 };
      rooms.push({
        id: `room-${number}`,
        number,
        name: `Kamar ${number} - ${type.name}`,
        floor,
        building: floor === 1 ? 'Gedung A' : 'Gedung B',
        size: type.size,
        feature: type.feature,
        status: ticket ? 'perbaikan' : vacant ? 'kosong' : 'terisi',
        price: type.price,
        facilities: FACILITIES.slice(0, 3 + (i % 3)),
        tenant,
        leaseStart: tenant ? `2025-0${(i % 6) + 1}-01` : null,
        leaseEnd: tenant ? `2026-0${(i % 6) + 1}-01` : null,
        ticket: ticket
          ? {
              code: `TK-1${number}`,
              title: 'Kran Air Kamar Mandi Bocor',
              urgency: 'Sedang',
              complaint: 'Kran di wastafel kamar mandi tidak bisa ditutup rapat, air menetes terus ke lantai dan bikin licin.',
              reportedAt: 'Kemarin, 14:10 WIB',
              technician: 'Pak Joko Santoso',
              schedule: 'Hari ini, 16:00 WIB',
            }
          : null,
      });
    }
  }
  return rooms;
}

export const roomsStore: Room[] = build();

const INVENTORY: RoomInventoryItem[] = [
  { name: 'Kasur Springbed Single (120x200)', note: 'Sprei ganti rutin, divan kayu jati solid', icon: 'material-symbols:bed-outline' },
  { name: 'AC 0.5 PK Inverter', note: 'Hemat energi, servis rutin tiap 3 bulan', icon: 'material-symbols:mode-fan-outline' },
  { name: 'Kamar Mandi Dalam', note: 'Water heater 15L, shower set, closet duduk', icon: 'material-symbols:shower-outline' },
  { name: 'Lemari Pakaian 2 Pintu + Cermin', note: 'Kayu multiplek HPL anti-rayap', icon: 'material-symbols:door-sliding-outline' },
  { name: 'Meja & Kursi Belajar Ergonomis', note: 'Meja 120cm dengan colokan ganda', icon: 'material-symbols:desk-outline' },
  { name: 'WiFi Dedicated 50 Mbps', note: 'Access point di depan lorong kamar', icon: 'material-symbols:wifi' },
];

export function toRoomDetail(room: Room): RoomDetail {
  return {
    ...room,
    unitCode: `GAH-${room.number}-${room.building.slice(-1)}`,
    address: `${room.building}, Lt. ${room.floor} • Jl. Senopati Dalam No. 12`,
    capacity: '1 Orang',
    condition: 'Prima 95%',
    photos: [
      { label: 'Sudut Utama', url: '/images/kos-detail/room-bedroom.jpg' },
      { label: 'Kamar Mandi', url: '/images/kos-detail/room-bathroom.jpg' },
      { label: 'Meja Belajar', url: '/images/kos-detail/room-workspace.jpg' },
    ],
    inventory: INVENTORY,
  };
}
