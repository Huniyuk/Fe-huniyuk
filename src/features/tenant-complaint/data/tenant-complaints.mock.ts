export type ComplaintStatus = 'Dalam Proses' | 'Menunggu' | 'Selesai';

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

export const complaintStats = [
  {
    id: 'processing',
    label: 'Sedang Diproses',
    value: 10,
    icon: 'material-symbols:campaign-rounded',
    iconBg: 'bg-[#FEE2E2]',
    iconColor: 'text-[#EF4444]',
    circleTop: '-top-8 -right-4 h-28 w-28 bg-[#FEE2E2]/55',
    circleBottom: '-bottom-14 -right-4 h-28 w-28 bg-[#FEE2E2]/55',
  },
  {
    id: 'waiting',
    label: 'Menunggu',
    value: 13,
    icon: 'material-symbols:settings-rounded',
    iconBg: 'bg-[#FEF3C7]',
    iconColor: 'text-[#D97706]',
    circleTop: '-top-10 -right-2 h-28 w-28 bg-[#FEF3C7]/65',
    circleBottom: '-bottom-14 -right-3 h-32 w-32 bg-white shadow-[0_-4px_16px_rgba(15,23,42,0.05)]',
  },
  {
    id: 'completed',
    label: 'Selesai',
    value: 20,
    icon: 'material-symbols:check-circle-outline-rounded',
    iconBg: 'bg-[#CCFBF1]',
    iconColor: 'text-[#0D9488]',
    circleTop: '-top-10 -right-4 h-32 w-32 bg-[#CCFBF1]/70',
    circleBottom: '-bottom-12 -right-3 h-24 w-24 bg-[#CCFBF1]/70',
  },
] as const;

export const complaints: Complaint[] = [
  {
    id: 'KP-2041',
    title: 'AC Tidak Dingin & Meneteskan Air',
    category: 'AC Daikin 1 PK • Kamar 204',
    categoryTone: 'teal',
    status: 'Dalam Proses',
    description:
      'Suhu diset 18°C tetap terasa panas dan ada tetesan air merembes menetes ke lantai parket kamar.',
    date: '03 Juni 2025, 08:15 WIB',
    metaIcon: 'material-symbols:schedule-outline',
    metaText: 'Kunjungan: Besok, 10:00 WIB',
    buttonLabel: 'Lihat Detail',
    isPrimaryButton: true,
  },
  {
    id: 'KP-1988',
    title: 'Kran Shower Bocor & Tekanan Air Lemah',
    category: 'Kamar Mandi Dalam • Kamar 204',
    categoryTone: 'neutral',
    status: 'Menunggu',
    showDot: true,
    description:
      'Air shower merembes terus saat kran ditutup rapat dan water heater lama panas.',
    date: '02 Juni 2025, 14:20 WIB',
    metaIcon: 'material-symbols:engineering-outline',
    metaText: 'Pak Trisno (Maintenance)',
    buttonLabel: 'Lihat Detail',
  },
  {
    id: 'KP-1850',
    title: 'Stopkontak Longgar & Sempat Ada Percikan Api',
    category: 'Stopkontak Meja Belajar',
    categoryTone: 'neutral',
    status: 'Selesai',
    description:
      'Telah diganti dengan unit baru Panasonic double socket berarde SNI stabil 220V.',
    date: 'Selesai pada: 28 Mei 2025',
    metaIcon: 'material-symbols:star-rounded',
    metaText: '5.0 (Puas)',
    buttonLabel: 'Detail Riwayat',
  },
  {
    id: 'KP-1720',
    title: 'Engsel Pintu Lemari Kendor & Kurang Rapat',
    category: 'Lemari Pakaian 2 Pintu',
    categoryTone: 'neutral',
    status: 'Selesai',
    description:
      'Penyetelan dan penggantian 2 pasang engsel sendok hidrolik soft-close stainless steel.',
    date: 'Selesai pada: 12 Mei 2025',
    metaIcon: 'material-symbols:check-circle-outline-rounded',
    metaText: 'Garansi 30 Hari',
    buttonLabel: 'Detail Riwayat',
  },
];