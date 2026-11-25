import { roomsStore, toRoomDetail } from '@/features/owner-rooms/data/rooms.mock';
import type { NewRoomPayload, Room, RoomDetail } from '@/features/owner-rooms/types/room.type';

const delay = <T,>(value: T, ms = 250) => new Promise<T>((resolve) => setTimeout(() => resolve(value), ms));

export const roomsApi = {
  list(): Promise<Room[]> {
    return delay([...roomsStore]);
  },

  async detail(id: string): Promise<RoomDetail> {
    const room = roomsStore.find((r) => r.id === id);
    if (!room) throw new Error('Kamar tidak ditemukan.');
    return delay(toRoomDetail(room));
  },

  async create(payload: NewRoomPayload): Promise<Room> {
    const number = payload.name.match(/\d+/)?.[0] ?? String(roomsStore.length + 1);
    if (roomsStore.some((r) => r.number === number)) throw new Error(`Nomor kamar ${number} sudah terdaftar.`);
    const room: Room = {
      id: `room-${number}-${Date.now()}`,
      number,
      name: payload.name,
      floor: payload.floor,
      building: payload.building,
      size: 12,
      feature: payload.type,
      status: payload.status,
      price: payload.price,
      facilities: payload.facilities,
      tenant: null,
      leaseStart: null,
      leaseEnd: null,
      ticket: null,
    };
    roomsStore.push(room);
    return delay(room);
  },
};
