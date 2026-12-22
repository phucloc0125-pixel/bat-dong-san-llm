export type UserRole = 'ADMIN' | 'MANAGER' | 'SALE' | 'ENTERPRISE' | 'USER';

export interface User {
  id: number;
  email: string;
  full_name: string;
  company_name?: string;
  role: UserRole;
  is_active: boolean;
  avatar?: string;
  password_hint?: string;
  created_at: string;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
  user: User;
}

export type AnalysisStatus = 'PENDING' | 'RUNNING' | 'COMPLETED' | 'FAILED';

export interface KeywordFreq {
  text: string;
  value: number;
}

export interface TrendPoint {
  date: string;
  positive: number;
  negative: number;
  neutral: number;
  total: number;
}

export interface PostItem {
  id: number;
  platform: string;
  content: string;
  author?: string;
  url?: string;
  likes: number;
  comments: number;
  shares: number;
  sentiment: 'positive' | 'negative' | 'neutral';
  sentiment_score: number;
  posted_at?: string;
}

export interface AnalysisDetail {
  id: number;
  keyword: string;
  platforms: string[];
  status: AnalysisStatus;
  total_posts: number;
  positive_count: number;
  negative_count: number;
  neutral_count: number;
  positive_pct: number;
  negative_pct: number;
  neutral_pct: number;
  avg_sentiment_score: number;
  top_keywords: KeywordFreq[];
  trend_data: TrendPoint[];
  platform_distribution: Record<string, number>;
  ai_summary?: string;
  ai_recommendations: string[];
  crisis_detected: number;
  created_at: string;
  completed_at?: string;
}

export interface AnalysisSummaryItem {
  id: number;
  keyword: string;
  platforms: string[];
  status: AnalysisStatus;
  total_posts: number;
  positive_pct: number;
  negative_pct: number;
  crisis_detected: number;
  created_at: string;
}

export interface DashboardStats {
  total_analyses: number;
  completed_analyses: number;
  crisis_count: number;
  total_posts_analyzed: number;
  total_users: number;
  recent_analyses: {
    id: number;
    keyword: string;
    status: string;
    positive_pct: number;
    negative_pct: number;
    total_posts: number;
    crisis_detected: number;
    created_at: string;
  }[];
}

export interface HcmcDistrictData {
  id: string;
  district: string;
  region: string;
  region_code: string;
  highlight_driver: string;
  tho_cu: {
    label: string;
    market_price_min: number;
    market_price_max: number;
    avg_price: number;
    state_price_2026: string;
    change_pct: number;
    trend: string;
    analysis: string;
  };
  nong_nghiep: {
    label: string;
    market_price_min: number;
    market_price_max: number;
    avg_price: number;
    state_price_2026: string;
    change_pct: number;
    trend: string;
    analysis: string;
  };
  chung_cu: {
    label: string;
    primary_price: number;
    secondary_price: number;
    price_range: string;
    primary_change_pct: number;
    secondary_change_pct: number;
    change_pct: number;
    trend: string;
    analysis: string;
  };
}

export interface HcmcMarketResponse {
  updated_at: string;
  has_custom_updates?: boolean;
  city: string;
  summary: {
    tho_cu: any;
    nong_nghiep: any;
    chung_cu: any;
  };
  districts: HcmcDistrictData[];
  quarterly_trends: {
    tho_cu: any[];
    nong_nghiep: any[];
    chung_cu: any[];
  };
  rising_zones: {
    area: string;
    region: string;
    change_pct: number;
    price: string;
    reason: string;
  }[];
  declining_zones: {
    area: string;
    region: string;
    change_pct: number;
    price: string;
    reason: string;
  }[];
  sources: {
    id: string;
    name: string;
    type: string;
    scope: string;
    key_metrics: string;
    url: string;
  }[];
  methodology_note: string;
}
