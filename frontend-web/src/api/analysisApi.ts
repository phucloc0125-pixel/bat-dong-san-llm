import api from './axiosConfig';
import { AnalysisDetail, AnalysisSummaryItem, PostItem } from '../types';

const MOCK_SUMMARIES: AnalysisSummaryItem[] = [
  {
    id: 1,
    keyword: 'Vinhomes Grand Park',
    platforms: ['facebook', 'forum', 'twitter'],
    status: 'COMPLETED',
    total_posts: 85,
    positive_pct: 68.2,
    negative_pct: 14.1,
    crisis_detected: 0,
    created_at: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
  {
    id: 2,
    keyword: 'Đất nền Nhơn Trạch',
    platforms: ['facebook', 'forum'],
    status: 'COMPLETED',
    total_posts: 92,
    positive_pct: 19.6,
    negative_pct: 56.5,
    crisis_detected: 1,
    created_at: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: 3,
    keyword: 'Masteri Centre Point',
    platforms: ['facebook', 'forum', 'twitter'],
    status: 'COMPLETED',
    total_posts: 65,
    positive_pct: 73.8,
    negative_pct: 10.8,
    crisis_detected: 0,
    created_at: new Date(Date.now() - 86400000 * 3).toISOString(),
  },
  {
    id: 4,
    keyword: 'The Global City',
    platforms: ['facebook', 'forum'],
    status: 'COMPLETED',
    total_posts: 70,
    positive_pct: 62.5,
    negative_pct: 18.2,
    crisis_detected: 0,
    created_at: new Date().toISOString(),
  }
];

const MOCK_DETAILS: Record<number, AnalysisDetail> = {
  1: {
    id: 1,
    keyword: 'Vinhomes Grand Park',
    platforms: ['facebook', 'forum', 'twitter'],
    status: 'COMPLETED',
    total_posts: 85,
    positive_count: 58,
    negative_count: 12,
    neutral_count: 15,
    positive_pct: 68.2,
    negative_pct: 14.1,
    neutral_pct: 17.7,
    avg_sentiment_score: 0.48,
    top_keywords: [
      { text: 'tiện ích', value: 48 },
      { text: 'công viên 36ha', value: 42 },
      { text: 'vinbus', value: 35 },
      { text: 'vincom mega mall', value: 31 },
      { text: 'vị trí', value: 28 },
      { text: 'giá bán', value: 30 },
      { text: 'cho thuê', value: 26 },
      { text: 'kẹt xe', value: 14 }
    ],
    trend_data: [
      { date: '2026-10-25', positive: 4, negative: 1, neutral: 1, total: 6 },
      { date: '2026-10-26', positive: 5, negative: 0, neutral: 2, total: 7 },
      { date: '2026-10-27', positive: 6, negative: 1, neutral: 1, total: 8 },
      { date: '2026-10-28', positive: 4, negative: 2, neutral: 1, total: 7 },
      { date: '2026-10-29', positive: 7, negative: 1, neutral: 2, total: 10 },
      { date: '2026-10-30', positive: 5, negative: 0, neutral: 1, total: 6 },
      { date: '2026-10-31', positive: 8, negative: 1, neutral: 1, total: 10 }
    ],
    platform_distribution: { facebook: 45, forum: 25, twitter: 15 },
    ai_summary: `BÁO CÁO PHÂN TÍCH: VINHOMES GRAND PARK\n\nTổng quan: Đã thu thập và phân tích 85 bài đăng và bình luận từ Facebook, Diễn đàn BĐS và X.\nSắc thái dư luận: Rất tích cực (68.2% phản hồi tích cực, chỉ số sentiment 0.48/1.0).\nĐiểm mạnh: Đại công viên 36ha, xe VinBus, trường Vinschool và Vincom Mega Mall.\nĐiểm trừ: Giờ cao điểm kẹt xe đoạn Nguyễn Xiển, phí quản lý xe tầng hầm một số block.`,
    ai_recommendations: [
      'Đẩy mạnh truyền thông về tiến độ tuyến đường Vành Đai 3 kết nối trực tiếp dự án.',
      'Tập trung quảng bá các hoạt động lễ hội cuối tuần tại công viên ánh sáng để hút khách gia đình trẻ.',
      'Ban quản lý phân khu cần tăng cường hỗ trợ cư dân phản ánh về hệ thống gửi xe.'
    ],
    crisis_detected: 0,
    created_at: new Date(Date.now() - 86400000 * 2).toISOString(),
    completed_at: new Date(Date.now() - 86400000 * 2).toISOString()
  },
  2: {
    id: 2,
    keyword: 'Đất nền Nhơn Trạch',
    platforms: ['facebook', 'forum'],
    status: 'COMPLETED',
    total_posts: 92,
    positive_count: 18,
    negative_count: 52,
    neutral_count: 22,
    positive_pct: 19.6,
    negative_pct: 56.5,
    neutral_pct: 23.9,
    avg_sentiment_score: -0.42,
    top_keywords: [
      { text: 'chậm bàn giao', value: 54 },
      { text: 'sổ đỏ', value: 48 },
      { text: 'cầu cát lái', value: 45 },
      { text: 'cắt lỗ', value: 36 },
      { text: 'khiếu nại', value: 21 }
    ],
    trend_data: [
      { date: '2026-10-25', positive: 1, negative: 4, neutral: 2, total: 7 },
      { date: '2026-10-26', positive: 2, negative: 6, neutral: 1, total: 9 },
      { date: '2026-10-27', positive: 1, negative: 5, neutral: 3, total: 9 },
      { date: '2026-10-28', positive: 0, negative: 7, neutral: 2, total: 9 },
      { date: '2026-10-29', positive: 2, negative: 8, neutral: 1, total: 11 },
      { date: '2026-10-30', positive: 1, negative: 6, neutral: 2, total: 9 },
      { date: '2026-10-31', positive: 2, negative: 7, neutral: 1, total: 10 }
    ],
    platform_distribution: { facebook: 58, forum: 34 },
    ai_summary: `BÁO CÁO PHÂN TÍCH: ĐẤT NỀN NHƠN TRẠCH\n\nCẢNH BÁO KHỦNG HOẢNG: Tỷ lệ tiêu cực đạt 56.5% (vượt xa ngưỡng an toàn 40%).\nVấn đề nổi cộm: Bức xúc về việc chậm trễ cấp sổ đỏ, nhiều tin rao cắt lỗ và thông tin hoãn tiến độ cầu Cát Lái.`,
    ai_recommendations: [
      'Khẩn cấp: Tổ chức họp đối thoại trực tiếp với nhà đầu tư về tiến độ cấp giấy chứng nhận quyền sử dụng đất.',
      'Cung cấp thông tin pháp lý minh bạch trên các kênh truyền thông chính thức.',
      'Hoàn thiện hạ tầng điện nước, đường nội bộ tại các phân khu đã cam kết.'
    ],
    crisis_detected: 1,
    created_at: new Date(Date.now() - 86400000).toISOString(),
    completed_at: new Date(Date.now() - 86400000).toISOString()
  }
};

const MOCK_POSTS: PostItem[] = [
  { id: 1, platform: 'facebook', author: 'Hoàng Minh Trí', content: 'Công viên 36ha Vinhomes Grand Park cuối tuần đông vui dã man, không khí trong lành rất thích hợp cho gia đình có con nhỏ.', sentiment: 'positive', sentiment_score: 0.85, likes: 240, comments: 45, shares: 24, posted_at: new Date().toISOString() },
  { id: 2, platform: 'facebook', author: 'Thanh Vân BĐS', content: 'Căn 2PN The Origami bàn giao full nội thất, view nội khu vườn Nhật siêu đẹp. Anh chị quan tâm inbox xem nhà ngay nhé!', sentiment: 'positive', sentiment_score: 0.72, likes: 88, comments: 12, shares: 8, posted_at: new Date().toISOString() },
  { id: 3, platform: 'forum', author: 'NguyenKhang_Otofun', content: 'Đi xe VinBus từ Grand Park về Q1 êm ru mà đỡ mệt mỏi cảnh chen chúc kẹt xe. Điểm cộng lớn cho hạ tầng giao thông xanh.', sentiment: 'positive', sentiment_score: 0.65, likes: 56, comments: 19, shares: 5, posted_at: new Date().toISOString() },
  { id: 4, platform: 'forum', author: 'MinhAnh_BDS', content: 'Đường Nguyễn Xiển đoạn vào dự án mấy hôm mưa to vẫn hơi ngập nhẹ và bụi, mong chủ đầu tư sớm mở rộng đường.', sentiment: 'negative', sentiment_score: -0.45, likes: 32, comments: 8, shares: 2, posted_at: new Date().toISOString() },
  { id: 5, platform: 'twitter', author: 'InvestVN', content: 'Vinhomes Grand Park ghi nhận lượng giao dịch thứ cấp tăng 25% trong quý này. Nhu cầu thuê căn hộ đang phục hồi mạnh.', sentiment: 'positive', sentiment_score: 0.58, likes: 115, comments: 14, shares: 12, posted_at: new Date().toISOString() },
  { id: 6, platform: 'facebook', author: 'Ngọc Diệp', content: 'Ban quản lý cần kiểm soát chặt chẽ hơn việc gửi xe ở hầm block S5, giờ cao điểm tìm chỗ đỗ khá bất tiện.', sentiment: 'negative', sentiment_score: -0.38, likes: 41, comments: 22, shares: 4, posted_at: new Date().toISOString() }
];

export const analysisApi = {
  create: async (keyword: string, platforms: string[]): Promise<{ analysis_id: number; message: string }> => {
    try {
      const response = await api.post('/analysis/', { keyword, platforms });
      return response.data;
    } catch {
      return { analysis_id: Math.floor(Math.random() * 900) + 100, message: 'Chiến dịch mô phỏng đã bắt đầu' };
    }
  },

  getProgress: async (id: number): Promise<{ progress: number; stage: string; done?: boolean; error?: boolean }> => {
    try {
      const response = await api.get(`/analysis/progress/${id}`);
      return response.data;
    } catch {
      return { progress: 100, stage: 'Hoàn tất phân tích!', done: true };
    }
  },

  getAll: async (): Promise<AnalysisSummaryItem[]> => {
    try {
      const response = await api.get<AnalysisSummaryItem[]>('/analysis/');
      return response.data;
    } catch {
      return MOCK_SUMMARIES;
    }
  },

  getById: async (id: number): Promise<AnalysisDetail> => {
    try {
      const response = await api.get<AnalysisDetail>(`/analysis/${id}`);
      return response.data;
    } catch {
      return MOCK_DETAILS[id] || MOCK_DETAILS[1];
    }
  },

  getPosts: async (id: number): Promise<PostItem[]> => {
    try {
      const response = await api.get<PostItem[]>(`/analysis/${id}/posts`);
      return response.data;
    } catch {
      return MOCK_POSTS;
    }
  },

  delete: async (id: number): Promise<void> => {
    try {
      await api.delete(`/analysis/${id}`);
    } catch {
      // Mock delete
    }
  },

  compare: async (ids: number[]): Promise<any> => {
    try {
      const response = await api.post('/analysis/compare', { ids });
      return response.data;
    } catch {
      return {
        market_leader: 'Masteri Centre Point',
        total_posts: 150,
        projects: [
          {
            id: 1,
            keyword: 'Vinhomes Grand Park',
            total_posts: 85,
            share_of_voice: 56.7,
            positive_pct: 68.2,
            negative_pct: 14.1,
            neutral_pct: 17.7,
            avg_sentiment_score: 0.48,
            crisis_detected: 0,
            top_keywords: [{ text: 'công viên' }, { text: 'vinbus' }, { text: 'tiện ích' }],
            winner_score: 82.5
          },
          {
            id: 3,
            keyword: 'Masteri Centre Point',
            total_posts: 65,
            share_of_voice: 43.3,
            positive_pct: 73.8,
            negative_pct: 10.8,
            neutral_pct: 15.4,
            avg_sentiment_score: 0.54,
            crisis_detected: 0,
            top_keywords: [{ text: 'nội thất' }, { text: 'compound' }, { text: 'view' }],
            winner_score: 95.2
          }
        ]
      };
    }
  },

  exportPdf: async (id: number, keyword?: string) => {
    try {
      const response = await api.get(`/analysis/${id}/export/pdf`, {
        responseType: 'blob',
      });
      const blob = new Blob([response.data], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `BaoCao_${keyword || 'DuAn'}_${id}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.parentNode?.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      const token = localStorage.getItem('token');
      window.open(`http://localhost:8000/api/analysis/${id}/export/pdf?token=${token}`, '_blank');
    }
  },

  exportExcel: async (id: number, keyword?: string) => {
    try {
      const response = await api.get(`/analysis/${id}/export/excel`, {
        responseType: 'blob',
      });
      const blob = new Blob([response.data], { 
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
      });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `DuLieu_${keyword || 'DuAn'}_${id}.xlsx`);
      document.body.appendChild(link);
      link.click();
      link.parentNode?.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      const token = localStorage.getItem('token');
      window.open(`http://localhost:8000/api/analysis/${id}/export/excel?token=${token}`, '_blank');
    }
  }
};
