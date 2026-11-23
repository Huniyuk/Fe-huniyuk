export type BillLineItem = {
  id: string;
  icon: string;
  label: string;
  sublabel?: string;
  amount: number;
  isDiscount?: boolean;
};

export type PaymentChannel = {
  id: string;
  icon: string;
  name: string;
  subtitle: string;
  badge?: string;
  accountOrNote: string;
  isActionLink?: boolean;
};

export type BillingHelpCard = {
  id: string;
  icon: string;
  iconColor: string;
  title: string;
  description: string;
  linkLabel: string;
  href: string;
};

export const activeBillData = {
  statusLabel: 'Menunggu Pembayaran',
  invoiceNumber: '#INV/KP/202506/0042',
  dueDateLabel: 'Jatuh Tempo: 15 Juni 2025 (Tersisa 5 Hari)',
  roomTitle: 'Kamar Deluxe 204',
  roomSubtitle: 'Kos Pondok Indah Asri • Periode 01 Jun 2025 - 30 Jun 2025',
  items: [
    {
      id: 'rent',
      icon: 'material-symbols:king-bed-outline',
      label: 'Sewa Pokok Kamar (1 Bulan)',
      amount: 1650000,
    },
    {
      id: 'utility',
      icon: 'material-symbols:bolt-outline',
      label: 'Pemakaian Listrik & Air (Sub-Meter)',
      sublabel: 'Stand awal 1.240 kWh • akhir 1.390 kWh',
      amount: 150000,
    },
    {
      id: 'service',
      icon: 'material-symbols:cleaning-services-outline',
      label: 'Iuran Kebersihan & Keamanan Gedung',
      amount: 50000,
    },
    {
      id: 'discount',
      icon: 'material-symbols:sell-outline',
      label: 'Diskon Promo Loyalty Penghuni (6 Bln+)',
      amount: -50000,
      isDiscount: true,
    },
  ] satisfies BillLineItem[],
  meterNote:
    'Pencatatan meteran listrik dilakukan tanggal 28 setiap bulannya oleh pengelola kos. Bukti foto meteran tersedia di lembar invoice detail.',
  totalAmount: 1800000,
  taxNote: '*Sudah termasuk PPN dan jaminan kebersihan bulanan',
  guarantees: [
    'Verifikasi pembayaran otomatis dalam 60 detik',
    'Kuitansi resmi digital diterbitkan seketika',
  ],
};

export const paymentChannels: PaymentChannel[] = [
  {
    id: 'bca-va',
    icon: 'material-symbols:account-balance-wallet',
    name: 'BCA Virtual Account',
    subtitle: 'Verifikasi otomatis • Metode Utama',
    accountOrNote: '8277 0812 4492 0204',
  },
  {
    id: 'mandiri-va',
    icon: 'material-symbols:account-balance-wallet',
    name: 'Mandiri Virtual Account',
    subtitle: "Livin' by Mandiri, ATM & Internet Banking",
    accountOrNote: '8902 2049 8812 0019',
  },
  {
    id: 'qris',
    icon: 'material-symbols:qr-code-2-rounded',
    name: 'QRIS Bebas Biaya',
    subtitle: 'Scan dengan BCA, BRImo, Livin, GoPay, OVO, Dana',
    badge: 'Gratis',
    accountOrNote: 'Klik untuk tampilkan barcode QR ↗',
    isActionLink: true,
  },
  {
    id: 'ewallet',
    icon: 'material-symbols:account-balance-wallet',
    name: 'GoPay / ShopeePay',
    subtitle: 'Langsung dialihkan ke aplikasi dompet digital',
    accountOrNote: 'Terhubung ke: +62 812-****-3312',
  },
];

export const billingHelpCards: BillingHelpCard[] = [
  {
    id: 'extension',
    icon: 'material-symbols:event-available-outline',
    iconColor: 'text-brand',
    title: 'Butuh Perpanjangan Tempo?',
    description:
      'Jika tanggal gajian Anda bergeser, Anda dapat mengajukan penundaan jatuh tempo maksimal hingga 3 hari kerja tanpa penalti.',
    linkLabel: 'Ajukan Dispensasi Tanggal ›',
    href: '#dispensasi',
  },
  {
    id: 'penalty-policy',
    icon: 'material-symbols:tune-rounded',
    iconColor: 'text-[#F97316]',
    title: 'Kebijakan Denda Transparan',
    description:
      'Denda sebesar Rp 20.000/hari baru diberlakukan terhitung mulai H+3 setelah jatuh tempo (18 Juni). Kami selalu memprioritaskan komunikasi dua arah.',
    linkLabel: 'Pelajari Tata Tertib Hunian ›',
    href: '#tata-tertib',
  },
  {
    id: 'payment-issue',
    icon: 'material-symbols:support-agent-rounded',
    iconColor: 'text-brand',
    title: 'Kendala Pembayaran?',
    description:
      'Laporan saldo terpotong namun tagihan belum lunas? Tim finance KosPedia siap memverifikasi mutasi rekening Anda secara langsung.',
    linkLabel: 'Hubungi Finance Officer Kos ›',
    href: '#finance',
  },
];