import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { analysisApi } from '../api/analysisApi';
import { AnalysisSummaryItem } from '../types';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';
import { AlertOctagon, ShieldAlert, ArrowUpRight, Flame, BellRing, CheckCircle2 } from 'lucide-react';

export const CrisisCenterPage: React.FC = () => {
  const [analyses, setAnalyses] = useState<AnalysisSummaryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchList = async () => {
      try {
        const data = await analysisApi.getAll();
        setAnalyses(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchList();
  }, []);

  if (loading) return <LoadingSpinner text="Đang quét dữ liệu rủi ro truyền thông..." />;

  const crisisProjects = analyses.filter(a => a.crisis_detected === 1 || a.negative_pct >= 35);
  const safeProjects = analyses.filter(a => a.crisis_detected === 0 && a.negative_pct < 35);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="pb-3 border-b border-white/5">
        <div className="flex items-center gap-2 text-rose-400 text-xs font-bold uppercase tracking-wider mb-1">
          <Flame size={16} />
          <span>Hệ Thống Cảnh Báo Sớm Rủi Ro</span>
        </div>
        <h1 className="text-xl font-bold text-white tracking-tight">
          Radar Giám Sát & Ứng Phó Khủng Hoảng Truyền Thông BĐS
        </h1>
        <p className="text-xs text-slate-400 mt-0.5">
          Tự động phát hiện các làn sóng phàn nàn, khiếu nại tiến độ hoặc tranh chấp pháp lý trên mạng xã hội
        </p>
      </div>

      {/* KPI Alert Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="card-dark border border-rose-500/30 p-5 bg-gradient-to-br from-rose-950/30 to-[#1a2235]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-rose-400 uppercase tracking-wider">Cảnh báo khẩn cấp (Red Alert)</span>
            <AlertOctagon size={18} className="text-rose-400 animate-pulse" />
          </div>
          <div className="text-3xl font-black text-rose-400 mt-2">{crisisProjects.length}</div>
          <div className="text-[11px] text-slate-400 mt-1">Dự án có tỷ lệ tiêu cực vượt ngưỡng an toàn</div>
        </div>

        <div className="card-dark border border-emerald-500/30 p-5 bg-gradient-to-br from-emerald-950/30 to-[#1a2235]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Trạng thái an toàn (Safe)</span>
            <CheckCircle2 size={18} className="text-emerald-400" />
          </div>
          <div className="text-3xl font-black text-emerald-400 mt-2">{safeProjects.length}</div>
          <div className="text-[11px] text-slate-400 mt-1">Dư luận ổn định, tỷ lệ ủng hộ cao</div>
        </div>

        <div className="card-dark border border-gold-500/30 p-5 bg-gradient-to-br from-gold-950/20 to-[#1a2235]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-gold-400 uppercase tracking-wider">Ngưỡng kích hoạt tự động</span>
            <BellRing size={18} className="text-gold-400" />
          </div>
          <div className="text-3xl font-black text-gold-400 mt-2">&gt; 40%</div>
          <div className="text-[11px] text-slate-400 mt-1">Hệ thống gửi cảnh báo khi tiêu cực đạt mốc</div>
        </div>
      </div>

      {/* Crisis List */}
      <div className="card-dark border border-white/5 overflow-hidden">
        <div className="p-4 border-b border-white/5 bg-[#0A0E1A] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldAlert size={16} className="text-rose-400" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Danh sách dự án trong diện cảnh báo rủi ro cao ({crisisProjects.length})
            </h3>
          </div>
        </div>

        {crisisProjects.length > 0 ? (
          <div className="divide-y divide-white/5">
            {crisisProjects.map((p) => (
              <div key={p.id} className="p-5 hover:bg-white/[0.02] transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-white">{p.keyword}</span>
                    <span className="badge-red">
                      TIÊU CỰC {p.negative_pct}%
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Kênh phát sinh phản hồi: {p.platforms.join(', ')} • Quy mô quét: {p.total_posts} bài viết
                  </p>
                  <p className="text-[11px] text-rose-400/90 font-medium">
                    ⚠️ Nguy cơ: Xuất hiện các thảo luận khiếu nại pháp lý, tiến độ bàn giao hoặc bức xúc về phí quản lý.
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <Link
                    to={`/analysis/${p.id}`}
                    className="px-4 py-2 bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-500 hover:to-rose-600 text-white rounded-lg text-xs font-bold shadow-xs flex items-center gap-1.5 transition-all"
                  >
                    <span>Xem báo cáo xử lý khủng hoảng</span>
                    <ArrowUpRight size={13} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 text-xs text-slate-400">
            Hiện tại không có dự án nào vượt ngưỡng cảnh báo khủng hoảng truyền thông.
          </div>
        )}
      </div>

      {/* Guide Card */}
      <div className="card-dark p-5 border border-white/5 text-xs text-slate-400 space-y-2">
        <div className="font-bold text-white flex items-center gap-2">
          <div className="gold-dot" />
          <span>Quy trình 4 bước xử lý khủng hoảng truyền thông BĐS:</span>
        </div>
        <ol className="list-decimal pl-4 space-y-1.5 text-[11px] text-slate-400 leading-relaxed">
          <li><strong className="text-gold-400">Cô lập nguồn tin:</strong> Xác định chính xác diễn đàn/nhóm cư dân phát tán phản hồi tiêu cực đầu tiên.</li>
          <li><strong className="text-gold-400">Minh bạch thông tin:</strong> Ban hành thông cáo báo chí hoặc văn bản cập nhật tiến độ pháp lý chính thức.</li>
          <li><strong className="text-gold-400">Đối thoại trực tiếp:</strong> Tổ chức gặp gỡ ban đại diện khách hàng/cư dân để giải tỏa bức xúc.</li>
          <li><strong className="text-gold-400">Theo dõi phục hồi:</strong> Dùng hệ thống PropAnalytics giám sát chỉ số sentiment hàng tuần để kiểm chứng hiệu quả.</li>
        </ol>
      </div>
    </div>
  );
};
