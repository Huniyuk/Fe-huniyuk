export type FacilityCategory = {
  id: string;
  icon: string;
  title: string;
  subtitle: string;
};

export type AttachedMediaItem = {
  id: string;
  fileName: string;
  fileSize: string;
  uploadedAt: string;
  fileType: 'JPG' | 'PNG' | 'MP4';
  previewUrl: string;
};

export const tenantRoomInfo = {
  tenantName: 'Sarah Annisa',
  roomDetail: 'Kamar 204 • Lt. 2, Kos Pondok Indah Asri',
  whatsappNumber: '+62 812-3456-7890',
  whatsappNote: 'Notifikasi update tiket dikirim ke nomor ini',
};

export const facilityCategories: FacilityCategory[] = [
  {
    id: 'ac',
    icon: 'material-symbols:ac-unit-rounded',
    title: 'AC & Pendingin',
    subtitle: 'Bocor, tdk dingin, remote',
  },
  {
    id: 'electricity',
    icon: 'material-symbols:bolt-rounded',
    title: 'Kelistrikan & Lampu',
    subtitle: 'Stopkontak, lampu putus',
  },
  {
    id: 'plumbing-1',
    icon: 'material-symbols:shower-outline',
    title: 'Pipa & Kamar Mandi',
    subtitle: 'Kran bocor, shower, kloset',
  },
  {
    id: 'plumbing-2',
    icon: 'material-symbols:shower-outline',
    title: 'Pipa & Kamar Mandi',
    subtitle: 'Kran bocor, shower, kloset',
  },
  {
    id: 'furniture',
    icon: 'material-symbols:bed-outline',
    title: 'Kasur & Furnitur',
    subtitle: 'Lemari rusak, meja goyang',
  },
  {
    id: 'door-lock',
    icon: 'material-symbols:lock-outline',
    title: 'Pintu & Kunci',
    subtitle: 'Smart lock, slot macet',
  },
  {
    id: 'plumbing-3',
    icon: 'material-symbols:shower-outline',
    title: 'Pipa & Kamar Mandi',
    subtitle: 'Kran bocor, shower, kloset',
  },
  {
    id: 'plumbing-4',
    icon: 'material-symbols:shower-outline',
    title: 'Pipa & Kamar Mandi',
    subtitle: 'Kran bocor, shower, kloset',
  },
];

export const initialAttachedFiles: AttachedMediaItem[] = [
  {
    id: 'file-1',
    fileName: 'bocoran_ac_indoor_bawah.jpg',
    fileSize: '2.4 MB',
    uploadedAt: '2 Menit lalu',
    fileType: 'JPG',
    previewUrl:
      'https://refcon.co.id/wp-content/uploads/2025/05/AC-Wall-Mounted-Indoor-1.jpg',
  },
  {
    id: 'file-2',
    fileName: 'layar_remote_dan_filter.png',
    fileSize: '1.8 MB',
    uploadedAt: 'Baru saja',
    fileType: 'PNG',
    previewUrl:
      'https://www.erateknik.com/wp-content/uploads/2025/08/Arti-Lambang-pada-Remote-AC.jpg',
  },
];