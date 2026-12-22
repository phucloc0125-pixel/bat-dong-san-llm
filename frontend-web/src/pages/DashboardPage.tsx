import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Building2, 
  MessageSquare, 
  AlertOctagon, 
  CheckCircle2, 
  ArrowUpRight, 
  Plus, 
  Filter, 
  Bot,
  ArrowRight,
  TrendingUp,
  TrendingDown,
  Activity,
  Star,
  MapPin,
  BarChart3,
  BookOpen
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
  ReferenceLine,
  LabelList
} from 'recharts';
import { dashboardApi } from '../api/dashboardApi';
import { DashboardStats, HcmcMarketResponse } from '../types';
import { StatCard } from '../components/ui/StatCard';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';

export const DashboardPage: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [hcmcMarket, setHcmcMarket] = useState<HcmcMarketResponse | null>(null);
  const [landTab, setLandTab] = useState<'tho_cu' | 'nong_nghiep' | 'chung_cu'>('tho_cu');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [data, marketData] = await Promise.all([
          dashboardApi.getStats(),
          dashboardApi.getHcmcMarket('ALL').catch(() => null),
        ]);
        setStats(data);
        if (marketData) setHcmcMarket(marketData);
      } catch (err) {
        console.error(err);
        setStats({
          total_analyses: 6,
          total_posts_analyzed: 422,
          crisis_count: 2,
          completed_analyses: 6,
          recent_analyses: [
            { id: 1, keyword: 'Vinhomes Grand Park', status: 'COMPLETED', total_posts: 185, positive_pct: 72, negative_pct: 12, crisis_detected: 0, created_at: new Date().toISOString() },
            { id: 2, keyword: 'Masteri Centre Point', status: 'COMPLETED', total_posts: 124, positive_pct: 65, negative_pct: 15, crisis_detected: 0, created_at: new Date().toISOString() },
            { id: 3, keyword: 'The Global City', status: 'COMPLETED', total_posts: 113, positive_pct: 54, negative_pct: 38, crisis_detected: 1, created_at: new Date().toISOString() },
          ]
        } as any);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <LoadingSpinner text="Đang tải dữ liệu báo cáo..." />;

  return (
    <div className="space-y-6 max-w-7xl mx-auto">

      {/* Hero Banner */}
      <div className="relative rounded-2xl overflow-hidden border border-gold-500/20 shadow-dark">
        <div className="absolute inset-0 bg-gradient-to-br from-dark-900 via-navy-950 to-dark-900" />
        <div className="absolute inset-0 bg-pattern opacity-100" />
        {/* Gold glow */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-gold-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-navy-500/10 rounded-full blur-2xl" />

        <div className="relative p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-3 max-w-xl">
              <div className="flex items-center gap-2">
                <div className="gold-line" />
                <span className="text-[11px] font-bold text-gold-400 uppercase tracking-widest">
                  Trung Tâm Điều Hành
                </span>
              </div>
              <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight leading-tight">
                Dữ Liệu BĐS<br />
                <span className="text-gold-gradient">Thời Gian Thực</span>
              </h1>
              <p className="text-sm text-slate-400 leading-relaxed">
                Theo dõi sắc thái dư luận, phân tích rủi ro truyền thông và điều phối 
                AI chatbot đa kênh cho các dự án bất động sản.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {['Vinhomes Grand Park', 'Masteri Centre Point', 'The Global City'].map((p) => (
                  <span key={p} className="badge-gold text-[11px] px-2.5 py-1">{p}</span>
                ))}
              </div>
            </div>
            <div className="flex flex-col sm:flex-row md:flex-col gap-3 shrink-0">
              <Link
                to="/analysis/new"
                className="btn-gold text-sm px-5 py-2.5 justify-center"
              >
                <Plus size={15} />
                Tạo Chiến Dịch Mới
              </Link>
              <Link
                to="/history"
                className="btn-outline-gold text-sm px-5 py-2.5 justify-center"
              >
                <Filter size={14} />
                Lịch Sử Báo Cáo
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Dự Án Đang Theo Dõi"
          value={stats?.total_analyses || 0}
          icon={<Building2 size={20} />}
          trend="Tổng số từ khóa / dự án"
          color="gold"
        />
        <StatCard
          title="Thảo Luận Thu Thập"
          value={stats?.total_posts_analyzed.toLocaleString() || 0}
          icon={<MessageSquare size={20} />}
          trend="Facebook, Twitter, Diễn đàn"
          color="blue"
        />
        <StatCard
          title="Cảnh Báo Khủng Hoảng"
          value={stats?.crisis_count || 0}
          icon={<AlertOctagon size={20} />}
          trend={stats?.crisis_count ? 'Tiêu cực vượt ngưỡng 40%' : 'Chỉ số an toàn'}
          color={stats?.crisis_count ? 'red' : 'green'}
        />
        <StatCard
          title="Tỷ Lệ Hoàn Thành"
          value={`${stats?.total_analyses ? Math.round(((stats.completed_analyses || 0) / stats.total_analyses) * 100) : 100}%`}
          icon={<CheckCircle2 size={20} />}
          trend="Pipeline phân tích thành công"
          color="green"
        />
      </div>

      {/* AI Assistant Banner */}
      <div className="relative rounded-xl border border-gold-500/25 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-dark-700 via-dark-800 to-dark-700" />
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-gold-500 to-gold-700" />

        <div className="relative p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-gold-500/20 to-gold-700/20 border border-gold-500/30 flex items-center justify-center shrink-0">
              <Bot size={22} className="text-gold-400" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-bold text-sm text-white">Trợ Lý AI Đa Kênh — Zalo · Facebook · Telegram</span>
                <span className="badge-green text-[10px] animate-pulse">● 24/7 Tự Động</span>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                Tự động bắt từ khóa hỏi giá Vinhomes, Masteri, The Global City → Điều phối lead về Phòng Sale & Kế Toán.
              </p>
            </div>
          </div>
          <Link
            to="/zalo-assistant"
            className="btn-gold text-xs px-4 py-2 shrink-0"
          >
            Khung Trực Chat & Điều Phối
            <ArrowRight size={13} />
          </Link>
        </div>
      </div>

      {/* HCMC Market Quick Visualization Widget (Theo Khu Vực & Loại Đất) */}
      {hcmcMarket && (
        <div className="card-dark border border-amber-500/25 p-5 md:p-6 space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-400 border border-amber-500/30 uppercase tracking-wider">
                  <MapPin size={11} /> Dữ Liệu Thật TP.HCM 2025–2026
                </span>
                <span className="text-[11px] text-slate-400">
                  Nguồn: NQ 87/2025/NQ-HĐND • Batdongsan.com.vn • CBRE • DKRA
                </span>
              </div>
              <h2 className="text-lg font-black text-white flex items-center gap-2">
                <BarChart3 size={18} className="text-amber-400" />
                <span>Biến Động Giá Đất TP.HCM Theo Từng Khu Vực & Loại Hình</span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {([
                { key: 'tho_cu', label: 'Đất Thổ Cư' },
                { key: 'nong_nghiep', label: 'Đất Nông Nghiệp' },
                { key: 'chung_cu', label: 'Chung Cư' },
              ] as const).map((t) => (
                <button
                  key={t.key}
                  onClick={() => setLandTab(t.key)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                    landTab === t.key
                      ? 'bg-amber-500 text-slate-950 border-amber-400'
                      : 'bg-[#0A0E1A] text-slate-300 border-white/10 hover:border-amber-500/40'
                  }`}
                >
                  {t.label}
                </button>
              ))}
              <Link
                to="/hcmc-market"
                className="btn-outline-gold text-xs px-3.5 py-1.5"
              >
                Xem Chi Tiết & Xuất Excel
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            {/* Bar Chart % Tăng/Giảm */}
            <div className="lg:col-span-7 bg-[#0A0E1A] rounded-xl p-4 border border-white/10">
              <div className="text-xs font-bold text-slate-200 mb-3 flex items-center justify-between">
                <span>Biểu Đồ % Tăng / Giảm Giá Theo Quận/Huyện ({hcmcMarket.summary[landTab].title})</span>
                <span className="text-[11px] text-slate-400">Xanh: Tăng | Đỏ: Giảm</span>
              </div>
              <div className="w-full h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={hcmcMarket.districts
                      .map((d) => ({
                        name: d.district
                          .replace('TP. Thủ Đức (Lõi Q.2 cũ)', 'TĐ (Q.2)')
                          .replace('TP. Thủ Đức (Q.9 & Thủ Đức cũ)', 'TĐ (Q.9)')
                          .replace('Huyện ', '')
                          .replace('Quận ', 'Q.')
                          .replace('Q. Bình Thạnh', 'Bình Thạnh'),
                        fullName: d.district,
                        region: d.region,
                        change: d[landTab].change_pct,
                        labelStr: `${d[landTab].change_pct > 0 ? '+' : ''}${d[landTab].change_pct}%`,
                      }))
                      .filter((x) => !(landTab === 'nong_nghiep' && x.change === 0) && !(landTab === 'chung_cu' && x.fullName.includes('Cần Giờ')))
                      .sort((a, b) => b.change - a.change)}
                    margin={{ top: 20, right: 10, left: -15, bottom: 36 }}
                  >
                    <defs>
                      <linearGradient id="dashUp" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#34d399" stopOpacity={0.95} />
                        <stop offset="100%" stopColor="#059669" stopOpacity={0.75} />
                      </linearGradient>
                      <linearGradient id="dashDown" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#fb7185" stopOpacity={0.8} />
                        <stop offset="100%" stopColor="#e11d48" stopOpacity={0.95} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
                    <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#cbd5e1' }} angle={-22} textAnchor="end" interval={0} />
                    <YAxis
                      tick={{ fontSize: 10, fill: '#94a3b8' }}
                      unit="%"
                      domain={[(dataMin: number) => Math.min(0, dataMin), (dataMax: number) => Math.max(0, dataMax)]}
                      padding={{ top: 16, bottom: 16 }}
                    />
                    <ReferenceLine y={0} stroke="#64748b" />
                    <Tooltip
                      formatter={(v: number) => [`${v > 0 ? '+' : ''}${v}%`, 'Biến động']}
                      labelFormatter={(l, p) => p?.[0]?.payload ? `${p[0].payload.fullName} (${p[0].payload.region})` : l}
                      contentStyle={{ backgroundColor: '#0D121F', borderColor: '#f59e0b', borderRadius: '10px', color: '#fff', fontSize: '12px' }}
                    />
                    <Bar dataKey="change" radius={[4, 4, 4, 4]}>
                      {hcmcMarket.districts
                        .map((d) => ({
                          fullName: d.district,
                          change: d[landTab].change_pct,
                        }))
                        .filter((x) => !(landTab === 'nong_nghiep' && x.change === 0) && !(landTab === 'chung_cu' && x.fullName.includes('Cần Giờ')))
                        .sort((a, b) => b.change - a.change)
                        .map((entry, idx) => (
                          <Cell key={idx} fill={entry.change > 0 ? 'url(#dashUp)' : entry.change < 0 ? 'url(#dashDown)' : '#f59e0b'} />
                        ))}
                      <LabelList
                        dataKey="labelStr"
                        content={(props: any) => {
                          const { x, y, width, height, value } = props;
                          const num = parseFloat(String(value));
                          const isNeg = num < 0;
                          const textY = isNeg ? Math.max(y, y + height) + 12 : Math.min(y, y + height) - 5;
                          return (
                            <text x={x + width / 2} y={textY} fill={isNeg ? '#fb7185' : '#34d399'} textAnchor="middle" fontSize={9.5} fontWeight="bold">
                              {value}
                            </text>
                          );
                        }}
                      />
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Summary Tăng vs Giảm */}
            <div className="lg:col-span-5 space-y-3">
              <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25">
                <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-400 uppercase">
                  <TrendingUp size={14} /> Khu Vực Đang TĂNG
                </div>
                <div className="text-sm font-bold text-white mt-1">{hcmcMarket.summary[landTab].rising_leader}</div>
                <div className="text-[11px] text-slate-300 mt-1">
                  Động lực: Metro số 1, Cầu Cần Giờ, quỹ đất nội đô khan hiếm & nhu cầu ở thực.
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/25">
                <div className="flex items-center gap-1.5 text-xs font-bold text-rose-400 uppercase">
                  <TrendingDown size={14} /> Khu Vực Đang GIẢM
                </div>
                <div className="text-sm font-bold text-white mt-1">{hcmcMarket.summary[landTab].declining_leader}</div>
                <div className="text-[11px] text-slate-300 mt-1">
                  Nguyên nhân: Dòng tiền đầu cơ rút, siết tách thửa, áp lực lãi vay mua nhà 10-13%/năm.
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#0A0E1A] border border-white/10">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-amber-400 uppercase">
                  <BookOpen size={13} /> Cơ sở tham chiếu ({hcmcMarket.summary[landTab].title})
                </div>
                <div className="text-xs text-slate-200 mt-1 font-semibold">
                  Mặt bằng giá: {hcmcMarket.summary[landTab].avg_market_range}
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">
                  {hcmcMarket.summary[landTab].state_price_note}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Featured Projects */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="section-title">Dự Án Nổi Bật</h2>
            <div className="section-subtitle">Các dự án BĐS đang được theo dõi phân tích</div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              name: 'Vinhomes Grand Park',
              location: 'Quận 9, TP.HCM',
              price: 'Từ 2.5 tỷ/căn',
              sentiment: 92,
              color: 'from-emerald-900/40 to-dark-700',
              badge: 'Tích cực',
              badgeClass: 'badge-green',
              icon: '🏙️'
            },
            {
              name: 'Masteri Centre Point',
              location: 'Quận 9, TP.HCM',
              price: 'Từ 3.2 tỷ/căn',
              sentiment: 78,
              color: 'from-blue-900/40 to-dark-700',
              badge: 'Ổn định',
              badgeClass: 'badge-blue',
              icon: '🏢'
            },
            {
              name: 'The Global City',
              location: 'Thủ Đức, TP.HCM',
              price: 'Từ 4.8 tỷ/căn',
              sentiment: 65,
              color: 'from-gold-900/30 to-dark-700',
              badge: 'Đang theo dõi',
              badgeClass: 'badge-gold',
              icon: '🌆'
            },
          ].map((proj) => (
            <div key={proj.name} className={`card-dark bg-gradient-to-br ${proj.color} p-5 hover:border-gold-500/30 transition-all cursor-pointer group`}>
              <div className="flex items-start justify-between mb-3">
                <span className="text-2xl">{proj.icon}</span>
                <span className={proj.badgeClass}>{proj.badge}</span>
              </div>
              <h3 className="font-bold text-white text-sm mb-1 group-hover:text-gold-400 transition-colors">{proj.name}</h3>
              <div className="text-[11px] text-slate-400 mb-3">{proj.location}</div>
              <div className="flex items-center justify-between">
                <span className="text-gold-400 font-semibold text-xs">{proj.price}</span>
                <div className="flex items-center gap-1 text-[11px] text-slate-400">
                  <TrendingUp size={11} className="text-emerald-400" />
                  {proj.sentiment}% tích cực
                </div>
              </div>
              {/* Sentiment bar */}
              <div className="mt-3 h-1 bg-dark-900 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-gold-500 to-emerald-500 rounded-full transition-all"
                  style={{ width: `${proj.sentiment}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Campaigns Table */}
      <div className="card-dark overflow-hidden">
        <div className="p-5 border-b border-white/5 flex items-center justify-between">
          <div>
            <h3 className="section-title text-base">Chiến Dịch Phân Tích Gần Đây</h3>
            <p className="section-subtitle">Dữ liệu tổng hợp từ các kênh mạng xã hội</p>
          </div>
          <Link to="/history" className="text-xs font-semibold text-gold-400 hover:text-gold-300 flex items-center gap-1 transition-colors">
            Xem toàn bộ
            <ArrowUpRight size={13} />
          </Link>
        </div>

        {stats?.recent_analyses && stats.recent_analyses.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left table-dark">
              <thead>
                <tr>
                  <th>Tên dự án / Từ khóa</th>
                  <th>Trạng thái</th>
                  <th>Số bài</th>
                  <th>Tích cực</th>
                  <th>Tiêu cực</th>
                  <th>Rủi ro</th>
                  <th>Thời gian</th>
                  <th className="text-right">Chi tiết</th>
                </tr>
              </thead>
              <tbody>
                {stats.recent_analyses.map((item) => (
                  <tr key={item.id}>
                    <td className="font-semibold text-white">{item.keyword}</td>
                    <td>
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold ${
                        item.status === 'COMPLETED' 
                          ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20'
                          : item.status === 'RUNNING' 
                          ? 'bg-blue-500/15 text-blue-400 border border-blue-500/20 animate-pulse'
                          : 'bg-white/5 text-slate-400 border border-white/10'
                      }`}>
                        {item.status === 'COMPLETED' ? 'Hoàn thành' 
                          : item.status === 'RUNNING' ? 'Đang phân tích' 
                          : item.status}
                      </span>
                    </td>
                    <td className="text-slate-300">{item.total_posts} bài</td>
                    <td>
                      <span className="font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 text-[11px]">
                        {item.positive_pct}%
                      </span>
                    </td>
                    <td>
                      <span className={`font-semibold px-2 py-0.5 rounded border text-[11px] ${
                        item.negative_pct > 30 
                          ? 'text-rose-400 bg-rose-500/10 border-rose-500/20' 
                          : 'text-slate-400 bg-white/5 border-white/10'
                      }`}>
                        {item.negative_pct}%
                      </span>
                    </td>
                    <td>
                      {item.crisis_detected === 1 ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20">
                          <AlertOctagon size={11} /> Báo động
                        </span>
                      ) : (
                        <span className="text-[11px] text-emerald-400 font-semibold">An toàn</span>
                      )}
                    </td>
                    <td className="text-slate-500 text-[12px]">
                      {new Date(item.created_at).toLocaleDateString('vi-VN')}
                    </td>
                    <td className="text-right">
                      <Link
                        to={`/analysis/${item.id}`}
                        className="inline-flex items-center gap-1 font-semibold text-gold-400 hover:text-gold-300 text-[12px] transition-colors"
                      >
                        Xem báo cáo
                        <ArrowUpRight size={12} />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-16">
            <Activity size={32} className="text-slate-700 mx-auto mb-3" />
            <p className="text-sm text-slate-500 font-medium">Chưa có chiến dịch nào được khởi tạo.</p>
            <Link to="/analysis/new" className="btn-gold mt-4 inline-flex text-xs px-4 py-2">
              <Plus size={13} /> Tạo chiến dịch đầu tiên
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};
