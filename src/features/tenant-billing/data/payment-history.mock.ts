export type TransactionCategory = 'Semua Transaksi' | 'Sewa Kamar' | 'Deposit & Tambahan';

export type PaymentHistoryItem = {
  id: string;
  invoiceNumber: string;
  trxId: string;
  periodTitle: string;
  roomLocation: string;
  category: Exclude<TransactionCategory, 'Semua Transaksi'>;
  paymentDate: string;
  paymentTime: string;
  methodCode: string;
  methodLabel: string;
  amount: number;
  status: 'Lunas';
  year: string;
};

export const paymentHistoryTabs: { label: TransactionCategory; count: number }[] = [
  { label: 'Semua Transaksi', count: 5 },
  { label: 'Sewa Kamar', count: 5 },
  { label: 'Deposit & Tambahan', count: 1 },
];

export const paymentHistoryList: PaymentHistoryItem[] = [
  {
    id: '1',
    invoiceNumber: '#INV/KP/202504/0018',
    trxId: 'TRX-774821',
    periodTitle: 'Sewa Kamar April 2025',
    roomLocation: 'Kamar 204 • Griya Asri Indah',
    category: 'Sewa Kamar',
    paymentDate: '15 Apr 2025',
    paymentTime: '14:20 WIB',
    methodCode: 'QRIS',
    methodLabel: 'QRIS (GoPay)',
    amount: 1850000,
    status: 'Lunas',
    year: '2025',
  },
  {
    id: '2',
    invoiceNumber: '#INV/KP/202504/0018',
    trxId: 'TRX-774821',
    periodTitle: 'Sewa Kamar April 2025',
    roomLocation: 'Kamar 204 • Griya Asri Indah',
    category: 'Sewa Kamar',
    paymentDate: '15 Apr 2025',
    paymentTime: '14:20 WIB',
    methodCode: 'QRIS',
    methodLabel: 'QRIS (GoPay)',
    amount: 1850000,
    status: 'Lunas',
    year: '2025',
  },
  {
    id: '3',
    invoiceNumber: '#INV/KP/202504/0018',
    trxId: 'TRX-774821',
    periodTitle: 'Sewa Kamar April 2025',
    roomLocation: 'Kamar 204 • Griya Asri Indah',
    category: 'Sewa Kamar',
    paymentDate: '15 Apr 2025',
    paymentTime: '14:20 WIB',
    methodCode: 'QRIS',
    methodLabel: 'QRIS (GoPay)',
    amount: 1850000,
    status: 'Lunas',
    year: '2025',
  },
  {
    id: '4',
    invoiceNumber: '#INV/KP/202504/0018',
    trxId: 'TRX-774821',
    periodTitle: 'Sewa Kamar April 2025',
    roomLocation: 'Kamar 204 • Griya Asri Indah',
    category: 'Sewa Kamar',
    paymentDate: '15 Apr 2025',
    paymentTime: '14:20 WIB',
    methodCode: 'QRIS',
    methodLabel: 'QRIS (GoPay)',
    amount: 1850000,
    status: 'Lunas',
    year: '2025',
  },
  {
    id: '5',
    invoiceNumber: '#INV/KP/202504/0018',
    trxId: 'TRX-774821',
    periodTitle: 'Sewa Kamar April 2025',
    roomLocation: 'Kamar 204 • Griya Asri Indah',
    category: 'Sewa Kamar',
    paymentDate: '15 Apr 2025',
    paymentTime: '14:20 WIB',
    methodCode: 'QRIS',
    methodLabel: 'QRIS (GoPay)',
    amount: 1850000,
    status: 'Lunas',
    year: '2025',
  },
];