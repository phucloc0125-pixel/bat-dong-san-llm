import api from './axiosConfig';
import { DashboardStats, HcmcMarketResponse } from '../types';

const MOCK_STATS: DashboardStats = {
  total_analyses: 4,
  completed_analyses: 4,
  crisis_count: 1,
  total_posts_analyzed: 312,
  total_users: 3,
  recent_analyses: [
    {
      id: 1,
      keyword: 'Vinhomes Grand Park',
      status: 'COMPLETED',
      positive_pct: 68.2,
      negative_pct: 14.1,
      total_posts: 85,
      crisis_detected: 0,
      created_at: new Date(Date.now() - 86400000 * 2).toISOString(),
    },
    {
      id: 2,
      keyword: 'Đất nền Nhơn Trạch',
      status: 'COMPLETED',
      positive_pct: 19.6,
      negative_pct: 56.5,
      total_posts: 92,
      crisis_detected: 1,
      created_at: new Date(Date.now() - 86400000).toISOString(),
    },
    {
      id: 3,
      keyword: 'Masteri Centre Point',
      status: 'COMPLETED',
      positive_pct: 73.8,
      negative_pct: 10.8,
      total_posts: 65,
      crisis_detected: 0,
      created_at: new Date(Date.now() - 86400000 * 3).toISOString(),
    },
    {
      id: 4,
      keyword: 'The Global City',
      status: 'COMPLETED',
      positive_pct: 62.5,
      negative_pct: 18.2,
      total_posts: 70,
      crisis_detected: 0,
      created_at: new Date().toISOString(),
    }
  ]
};

export const dashboardApi = {
  getStats: async (): Promise<DashboardStats> => {
    try {
      const response = await api.get<DashboardStats>('/dashboard/stats');
      return response.data;
    } catch (error) {
      console.warn('Backend chưa sẵn sàng, sử dụng dữ liệu thị trường mô phỏng:', error);
      return MOCK_STATS;
    }
  },

  getHcmcMarket: async (region = 'ALL'): Promise<HcmcMarketResponse> => {
    const response = await api.get<HcmcMarketResponse>('/dashboard/hcmc-market', {
      params: { region }
    });
    return response.data;
  },

  updateHcmcDistrict: async (districtId: string, payload: Record<string, any>): Promise<HcmcMarketResponse> => {
    const response = await api.put<HcmcMarketResponse>(`/dashboard/hcmc-market/district/${districtId}`, payload);
    return response.data;
  },

  resetHcmcMarket: async (): Promise<HcmcMarketResponse> => {
    const response = await api.post<HcmcMarketResponse>('/dashboard/hcmc-market/reset');
    return response.data;
  },

  downloadHcmcExcel: async () => {
    const response = await api.get('/dashboard/hcmc-market/export-excel', {
      responseType: 'blob'
    });
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'Bao_Cao_Gia_Dat_BDS_TPHCM_2026.xlsx');
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
  }
};
