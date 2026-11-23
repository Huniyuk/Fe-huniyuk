import { http } from '@/shared/config/axios';
import type { ApiResponse } from '@/shared/types/api-response.type';
import { toKosDetail } from '@/features/kos-detail/api/kos-detail.mapper';
import type { KosDetail, KosDetailApi } from '@/features/kos-detail/types/kos-detail.type';

const LIST_DETAIL_ENDPOINT = '/owner/lihat_semua_detail';

export const kosDetailApi = {
  async getAll(): Promise<KosDetail[]> {
    const { data } = await http.get<ApiResponse<KosDetailApi[] | null>>(LIST_DETAIL_ENDPOINT);
    return Array.isArray(data.data) ? data.data.map(toKosDetail) : [];
  },
};
