import { http } from '@/shared/config/axios';
import { getErrorStatus } from '@/shared/utils/error-handler';
import type { ApiResponse } from '@/shared/types/api-response.type';
import { toKosDetail } from '@/features/kos-detail/api/kos-detail.mapper';
import type { KosDetail, KosDetailApi } from '@/features/kos-detail/types/kos-detail.type';

export const kosDetailApi = {
  async getById(id: string): Promise<KosDetail | null> {
    try {
      const { data } = await http.get<ApiResponse<KosDetailApi | null>>(`/view-kost-details/${encodeURIComponent(id)}`);
      return data.data ? toKosDetail(data.data) : null;
    } catch (error) {
      const status = getErrorStatus(error);
      if (status === 400 || status === 404) return null;
      throw error;
    }
  },
};
