import React, { useEffect, useState } from 'react';
import { analysisApi } from '../api/analysisApi';
import { AnalysisSummaryItem } from '../types';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';
import { ArrowLeftRight, Check, Trophy, AlertTriangle, ShieldCheck } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from 'recharts';

export const ComparePage: React.FC = () => {
  const [analyses, setAnalyses] = useState<AnalysisSummaryItem[]>([]);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [compareResult, setCompareResult] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [comparing, setComparing] = useState(false);

  useEffect(() => {
    const fetchList = async () => {
      try {
        const data = await analysisApi.getAll();
        setAnalyses(data);
        // Chọn sẵn 2 dự án đầu tiên nếu có
        if (data.length >= 2) {
          const initial = [data[0].id, data[1].id];
          setSelectedIds(initial);
          runCompare(initial);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchList();
  }, []);

  const runCompare = async (ids: number[]) => {
    if (ids.length < 2) return;
    setComparing(true);
    try {
      const res = await analysisApi.compare(ids);
      setCompareResult(res);
    } catch (err) {
      console.error(err);
    } finally {
      setComparing(false);
    }
  };

  const handleToggle = (id: number) => {
    let updated: number[];
    if (selectedIds.includes(id)) {
      if (selectedIds.length <= 2) {
        alert('Cần chọn tối thiểu 2 dự án để so sánh đối đầu');
        return;
      }
      updated = selectedIds.filter(i => i !== id);
    } else {
      if (selectedIds.length >= 3) {
        alert('Chỉ có thể chọn tối đa 3 dự án cùng lúc để đảm bảo hiển thị trực quan');
        return;
      }
      updated = [...selectedIds, id];
    }
    setSelectedIds(updated);
    runCompare(updated);
  };

  if (loading) return <LoadingSpinner text="Đang chuẩn bị dữ liệu đối soát..." />;

  // Chart data
  const chartData = compareResult?.projects?.map((p: any) => ({
    name: p.keyword,
    'Tích cực': p.positive_pct,
    'Tiêu cực': p.negative_pct,
    'Trung lập': p.neutral_pct,
  })) || [];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="pb-3 border-b border-white/5">
        <div className="flex items-center gap-2 mb-1">
          <div className="gold-line" />
          <span className="text-[11px] font-bold text-gold-400 uppercase tracking-widest">
            Benchmark Analysis
          </span>
        </div>
        <h1 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
          <ArrowLeftRight size={20} className="text-gold-400" />
          <span>So Sánh Đối Đầu & Đo Lường Thị Phần Truyền Thông</span>
        </h1>
        <p className="text-xs text-slate-400 mt-0.5">
          Benchmark sức khỏe thương hiệu giữa các dự án BĐS cạnh tranh trực tiếp trên thị trường
        </p>
      </div>

      {/* Select Projects Bar */}
      <div className="card-dark p-4 border border-white/5">
        <div className="text-xs font-bold text-gold-400 uppercase tracking-wider mb-2.5">
          Chọn 2 - 3 dự án cần đối chiếu (Đã chọn: {selectedIds.length}/3):
        </div>
        <div className="flex flex-wrap gap-2">
          {analyses.map((a) => {
            const isSelected = selectedIds.includes(a.id);
            return (
              <button
                key={a.id}
                onClick={() => handleToggle(a.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-gold-500/20 text-gold-300 border-gold-500 shadow-gold-sm'
                    : 'bg-[#0A0E1A] text-slate-400 border-white/5 hover:border-white/10 hover:text-white'
                }`}
              >
                {isSelected && <Check size={13} strokeWidth={3} />}
                <span>{a.keyword}</span>
              </button>
            );
          })}
        </div>
      </div>

      {comparing ? (
        <LoadingSpinner text="AI đang đối soát dữ liệu đa dự án..." />
      ) : compareResult && compareResult.projects ? (
        <div className="space-y-6">
          {/* Winner Banner */}
          {compareResult.market_leader && (
            <div className="card-dark border border-gold-500/30 p-5 bg-gradient-to-r from-gold-950/30 via-[#1a2235] to-[#1a2235] flex items-center justify-between flex-wrap gap-4 shadow-gold-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gold-500/20 text-gold-400 flex items-center justify-center border border-gold-500/30">
                  <Trophy size={20} />
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-gold-400 font-bold">Dự án chiếm ưu thế dư luận nhất</div>
                  <div className="text-base font-bold text-white mt-0.5">{compareResult.market_leader}</div>
                </div>
              </div>
              <div className="text-xs text-slate-400 text-right">
                <div>Tổng thảo luận phân tích: <strong className="text-white">{compareResult.total_posts} bài</strong></div>
                <div className="text-[11px] text-slate-500 mt-0.5">Dựa trên tỷ lệ ủng hộ và mức độ quan tâm đa nền tảng</div>
              </div>
            </div>
          )}

          {/* Cards side by side */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {compareResult.projects.map((p: any, idx: number) => (
              <div key={p.id} className="card-dark p-5 border border-white/5 relative overflow-hidden">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <span className="badge-gold text-[10px]">
                      Hạng #{idx + 1}
                    </span>
                    <h3 className="text-sm font-bold text-white mt-1.5">{p.keyword}</h3>
                  </div>
                  {p.crisis_detected === 1 ? (
                    <span className="badge-red flex items-center gap-1">
                      <AlertTriangle size={11} /> Khủng hoảng
                    </span>
                  ) : (
                    <span className="badge-green flex items-center gap-1">
                      <ShieldCheck size={11} /> Ổn định
                    </span>
                  )}
                </div>

                <div className="space-y-3 text-xs pt-3 border-t border-white/5">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Thị phần thảo luận (SOV):</span>
                    <span className="font-bold text-white">{p.share_of_voice}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Mức độ tích cực:</span>
                    <span className="font-bold text-emerald-400">{p.positive_pct}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Mức độ tiêu cực:</span>
                    <span className={`font-bold ${p.negative_pct > 30 ? 'text-rose-400' : 'text-slate-300'}`}>{p.negative_pct}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Điểm cảm xúc TB:</span>
                    <span className="font-bold text-gold-400">{p.avg_sentiment_score} / 1.0</span>
                  </div>
                </div>

                {/* Top keywords */}
                {p.top_keywords && p.top_keywords.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-white/5">
                    <div className="text-[10px] font-bold uppercase text-slate-500 mb-1.5">Chủ đề thảo luận chính:</div>
                    <div className="flex flex-wrap gap-1">
                      {p.top_keywords.map((kw: any, i: number) => (
                        <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-[#0A0E1A] border border-white/5 text-slate-400">
                          #{kw.text}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Bar Chart Comparison */}
          <div className="card-dark p-5 border border-white/5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gold-400 mb-1">
              Biểu đồ đối chiếu tỷ lệ cảm xúc
            </h4>
            <p className="text-[11px] text-slate-400 mb-4">So sánh trực tiếp cán cân tích cực / tiêu cực giữa các dự án</p>
            <div className="w-full h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: '#0A0E1A', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', fontSize: '12px' }} />
                  <Legend verticalAlign="top" height={36} />
                  <Bar dataKey="Tích cực" fill="#10b981" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="Tiêu cực" fill="#ef4444" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="Trung lập" fill="#94a3b8" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};
