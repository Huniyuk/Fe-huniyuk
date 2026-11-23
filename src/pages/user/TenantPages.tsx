import { LaporanFormView } from '@/features/laporan-kerusakan';
import { RiwayatView, TagihanView } from '@/features/tagihan';

export function TenantReportNewPage() {
  return <LaporanFormView />;
}

export function TenantBillsPage() {
  return <TagihanView />;
}

export function TenantPaymentHistoryPage() {
  return <RiwayatView />;
}
