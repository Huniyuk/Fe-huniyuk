import type { ComplaintCounts } from '@/features/tenant-complaint/types/complaint.type';

export const complaintStatStyles: {
  id: keyof ComplaintCounts;
  label: string;
  icon: string;
  iconBg: string;
  iconColor: string;
  circleTop: string;
  circleBottom: string;
}[] = [
  {
    id: 'processing',
    label: 'Sedang Diproses',
    icon: 'material-symbols:campaign-rounded',
    iconBg: 'bg-[#FEE2E2]',
    iconColor: 'text-[#EF4444]',
    circleTop: '-top-8 -right-4 h-28 w-28 bg-[#FEE2E2]/55',
    circleBottom: '-bottom-14 -right-4 h-28 w-28 bg-[#FEE2E2]/55',
  },
  {
    id: 'waiting',
    label: 'Menunggu',
    icon: 'material-symbols:settings-rounded',
    iconBg: 'bg-[#FEF3C7]',
    iconColor: 'text-[#D97706]',
    circleTop: '-top-10 -right-2 h-28 w-28 bg-[#FEF3C7]/65',
    circleBottom: '-bottom-14 -right-3 h-32 w-32 bg-white shadow-[0_-4px_16px_rgba(15,23,42,0.05)]',
  },
  {
    id: 'completed',
    label: 'Selesai',
    icon: 'material-symbols:check-circle-outline-rounded',
    iconBg: 'bg-[#CCFBF1]',
    iconColor: 'text-[#0D9488]',
    circleTop: '-top-10 -right-4 h-32 w-32 bg-[#CCFBF1]/70',
    circleBottom: '-bottom-12 -right-3 h-24 w-24 bg-[#CCFBF1]/70',
  },
];
