import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Play, Check, Database, Sparkles, Building2 } from 'lucide-react';
import { analysisApi } from '../api/analysisApi';
import { ProgressBar } from '../components/ui/ProgressBar';

export const NewAnalysisPage: React.FC = () => {
  const [keyword, setKeyword] = useState('');
  const [platforms, setPlatforms] = useState<string[]>(['facebook', 'twitter', 'forum']);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState('');
  const navigate = useNavigate();

  const handlePlatformToggle = (plat: string) => {
    if (platforms.includes(plat)) {
      if (platforms.length > 1) {
        setPlatforms(platforms.filter(p => p !== plat));
      }
    } else {
      setPlatforms([...platforms, plat]);
    }
  };

  const handleStartAnalysis = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!keyword.trim()) return;

    setIsSubmitting(true);
    setProgress(5);
    setStage('Đang kết nối hệ thống thu thập dữ liệu...');

    try {
      const res = await analysisApi.create(keyword, platforms);
      const analysisId = res.analysis_id;

      const interval = setInterval(async () => {
        try {
          const status = await analysisApi.getProgress(analysisId);
          setProgress(status.progress || 10);
          setStage(status.stage || 'Đang xử lý...');

          if (status.done || status.progress >= 100) {
            clearInterval(interval);
            setTimeout(() => {
              navigate(`/analysis/${analysisId}`);
            }, 600);
          }
          if (status.error) {
            clearInterval(interval);
            setIsSubmitting(false);
            alert('Có lỗi xảy ra trong quá trình thu thập');
          }
        } catch {
          // Polling tiếp tục
        }
      }, 1000);

    } catch (err: any) {
      alert(err.response?.data?.detail || 'Không thể tạo chiến dịch phân tích');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="border-b border-white/5 pb-3">
        <div className="flex items-center gap-2 mb-1">
          <div className="gold-line" />
          <span className="text-[11px] font-bold text-gold-400 uppercase tracking-widest">
            AI Market Intelligence
          </span>
        </div>
        <h1 className="text-xl font-bold text-white tracking-tight">
          Khởi Tạo Chiến Dịch Phân Tích Mới
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Hệ thống sẽ tiến hành quét dữ liệu đa kênh, trích xuất sắc thái tình cảm và tổng hợp báo cáo thị trường
        </p>
      </div>

      <div className="card-dark p-6 border border-gold-500/20">
        <form onSubmit={handleStartAnalysis} className="space-y-6">
          <div>
            <label className="block text-xs font-bold text-gold-400 uppercase tracking-wider mb-2">
              Từ khóa dự án hoặc thương hiệu BĐS
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                <Search size={16} />
              </div>
              <input
                type="text"
                required
                disabled={isSubmitting}
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Nhập tên dự án (VD: Vinhomes Grand Park, Masteri Thảo Điền, The Global City...)"
                className="input-dark pl-10"
              />
            </div>
            <p className="text-[11px] text-slate-500 mt-1.5 flex items-center gap-1">
              <Sparkles size={11} className="text-gold-400" />
              <span>Gợi ý: Sử dụng tên thương mại chính xác để độ chuẩn xác của mô hình phân tích đạt trên 95%.</span>
            </p>
          </div>

          <div>
            <label className="block text-xs font-bold text-gold-400 uppercase tracking-wider mb-2.5">
              Cấu hình nguồn dữ liệu quét
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { id: 'facebook', label: 'Facebook Groups & Pages', desc: 'Thảo luận cộng đồng, nhóm cư dân' },
                { id: 'twitter', label: 'Mạng xã hội X (Twitter)', desc: 'Xu hướng đầu tư, tin tức tài chính' },
                { id: 'forum', label: 'Diễn đàn Bất Động Sản', desc: 'Otofun, Webtretho, Batdongsan' },
              ].map((p) => {
                const isSelected = platforms.includes(p.id);
                return (
                  <div
                    key={p.id}
                    onClick={() => !isSubmitting && handlePlatformToggle(p.id)}
                    className={`p-4 rounded-xl border text-left cursor-pointer transition-all ${
                      isSelected
                        ? 'border-gold-500 bg-gold-500/10 text-white shadow-gold-sm'
                        : 'border-white/5 bg-[#0A0E1A] hover:border-white/10 text-slate-400'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold text-white">{p.label}</span>
                      <div className={`w-4 h-4 rounded flex items-center justify-center border ${
                        isSelected ? 'bg-gold-500 border-gold-500 text-white' : 'border-white/20 bg-transparent'
                      }`}>
                        {isSelected && <Check size={11} strokeWidth={3} />}
                      </div>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-normal">{p.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-2">
            {!isSubmitting ? (
              <button
                type="submit"
                className="btn-gold cursor-pointer"
              >
                <Play size={14} className="fill-current" />
                <span>Bắt đầu thu thập & phân tích dữ liệu</span>
              </button>
            ) : (
              <div className="pt-2">
                <ProgressBar progress={progress} stage={stage} />
              </div>
            )}
          </div>
        </form>
      </div>

      {/* Methodology Box */}
      <div className="card-dark p-5 text-xs text-slate-400 space-y-2 border border-white/5">
        <div className="font-semibold text-white flex items-center gap-1.5">
          <Database size={14} className="text-gold-400" />
          <span>Quy trình xử lý dữ liệu chuẩn khoa học:</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
          <div>
            <div className="font-semibold text-gold-400">1. Data Crawling</div>
            <div className="text-[11px] text-slate-400 mt-0.5">Thu thập bài đăng, bình luận có kiểm duyệt từ các nguồn mở.</div>
          </div>
          <div>
            <div className="font-semibold text-gold-400">2. NLP Sentiment Analysis</div>
            <div className="text-[11px] text-slate-400 mt-0.5">Tiền xử lý ngôn ngữ tiếng Việt & trích xuất sắc thái cảm xúc.</div>
          </div>
          <div>
            <div className="font-semibold text-gold-400">3. Risk Scoring & Summary</div>
            <div className="text-[11px] text-slate-400 mt-0.5">Đánh giá rủi ro truyền thông và tạo báo cáo chiến lược tự động.</div>
          </div>
        </div>
      </div>
    </div>
  );
};
