import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  FileDown, 
  Table as TableIcon, 
  AlertTriangle, 
  ArrowLeft, 
  ThumbsUp, 
  MessageCircle, 
  Layers, 
  CheckCircle2,
  Calendar,
  Globe,
  Search,
  Filter,
  ArrowUpDown,
  Printer
} from 'lucide-react';
import { analysisApi } from '../api/analysisApi';
import { AnalysisDetail, PostItem } from '../types';
import { SentimentPieChart } from '../components/charts/SentimentPieChart';
import { TrendLineChart } from '../components/charts/TrendLineChart';
import { PlatformBarChart } from '../components/charts/PlatformBarChart';
import { WordCloudChart } from '../components/charts/WordCloudChart';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';

export const AnalysisDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [analysis, setAnalysis] = useState<AnalysisDetail | null>(null);
  const [posts, setPosts] = useState<PostItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'charts' | 'posts'>('charts');

  // Filters for posts
  const [searchPost, setSearchPost] = useState('');
  const [sentimentFilter, setSentimentFilter] = useState<'all' | 'positive' | 'negative' | 'neutral'>('all');
  const [platformFilter, setPlatformFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'likes' | 'score' | 'latest'>('likes');

  useEffect(() => {
    const fetchDetail = async () => {
      if (!id) return;
      try {
        const detail = await analysisApi.getById(Number(id));
        setAnalysis(detail);
        const postList = await analysisApi.getPosts(Number(id));
        setPosts(postList);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDetail();
  }, [id]);

  if (loading) return <LoadingSpinner text="Đang tổng hợp báo cáo thị trường..." />;
  if (!analysis) return <div className="text-center py-10 text-sm text-slate-500">Không tìm thấy bản ghi phân tích</div>;

  // Filter posts
  const filteredPosts = posts.filter(p => {
    const matchSearch = p.content.toLowerCase().includes(searchPost.toLowerCase()) || 
                        (p.author && p.author.toLowerCase().includes(searchPost.toLowerCase()));
    const matchSentiment = sentimentFilter === 'all' || p.sentiment === sentimentFilter;
    const matchPlatform = platformFilter === 'all' || p.platform.toLowerCase() === platformFilter.toLowerCase();
    return matchSearch && matchSentiment && matchPlatform;
  }).sort((a, b) => {
    if (sortBy === 'likes') return b.likes - a.likes;
    if (sortBy === 'score') return Math.abs(b.sentiment_score) - Math.abs(a.sentiment_score);
    return b.id - a.id;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto print:p-0">
      {/* Top Header & Export Buttons */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-white/10 print:hidden">
        <div>
          <Link to="/history" className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-200 mb-2">
            <ArrowLeft size={13} /> Quay lại danh mục báo cáo
          </Link>
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-bold text-white tracking-tight">
              Báo cáo phân tích: {analysis.keyword}
            </h1>
            {analysis.crisis_detected === 1 && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200">
                <AlertTriangle size={13} /> Cảnh báo khủng hoảng
              </span>
            )}
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-500 mt-1">
            <span className="flex items-center gap-1">
              <Calendar size={13} /> {new Date(analysis.created_at).toLocaleDateString('vi-VN')}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Globe size={13} /> {analysis.platforms.join(', ')}
            </span>
            <span>•</span>
            <span>Quy mô quét: {analysis.total_posts} bài</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => window.print()}
            className="flex items-center gap-1.5 px-3 py-2 bg-white hover:bg-[#0A0E1A] text-slate-300 border border-slate-300 rounded-lg text-xs font-semibold shadow-xs transition-colors cursor-pointer"
            title="In báo cáo"
          >
            <Printer size={14} />
            <span>In</span>
          </button>
          <button
            onClick={() => analysisApi.exportPdf(analysis.id, analysis.keyword)}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-white hover:bg-[#0A0E1A] text-slate-300 border border-slate-300 rounded-lg text-xs font-semibold shadow-xs transition-colors cursor-pointer"
          >
            <FileDown size={14} className="text-rose-600" />
            <span>Xuất file PDF</span>
          </button>
          <button
            onClick={() => analysisApi.exportExcel(analysis.id, analysis.keyword)}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-white hover:bg-[#0A0E1A] text-slate-300 border border-slate-300 rounded-lg text-xs font-semibold shadow-xs transition-colors cursor-pointer"
          >
            <TableIcon size={14} className="text-emerald-600" />
            <span>Xuất file Excel</span>
          </button>
        </div>
      </div>

      {/* Executive Summary Card */}
      <div className="card-dark p-6 border border-white/5 shadow-dark">
        <div className="flex items-center justify-between pb-3 border-b border-white/5 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-blue-600"></div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Báo Cáo Tóm Tắt & Nhận Định Dữ Liệu
            </h3>
          </div>
          <span className="text-[11px] font-semibold text-slate-500 bg-[#0A0E1A] px-2.5 py-1 rounded border border-white/10">
            Điểm cảm xúc trung bình: {analysis.avg_sentiment_score} / 1.0
          </span>
        </div>

        <div className="text-xs leading-relaxed text-slate-300 whitespace-pre-line font-normal mb-5">
          {analysis.ai_summary}
        </div>

        {analysis.ai_recommendations && analysis.ai_recommendations.length > 0 && (
          <div className="bg-[#0A0E1A] p-4 rounded-lg border border-white/10/80">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-3 flex items-center gap-1.5">
              <CheckCircle2 size={14} className="text-gold-400" />
              <span>Khuyến nghị chiến lược cho doanh nghiệp:</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {analysis.ai_recommendations.map((rec, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-slate-300 bg-white p-3 rounded-md border border-white/10/80">
                  <span className="w-4 h-4 rounded bg-white/5 text-slate-300 flex items-center justify-center font-bold text-[10px] shrink-0 border border-slate-300">
                    {i + 1}
                  </span>
                  <span>{rec}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Tabs Menu */}
      <div className="flex border-b border-white/10 gap-6 text-xs font-semibold print:hidden">
        <button
          onClick={() => setActiveTab('charts')}
          className={`pb-3 border-b-2 transition-all flex items-center gap-2 cursor-pointer ${
            activeTab === 'charts'
              ? 'border-gold-500 text-gold-400'
              : 'border-transparent text-slate-500 hover:text-slate-200'
          }`}
        >
          <Layers size={15} />
          <span>Biểu đồ trực quan hóa</span>
        </button>
        <button
          onClick={() => setActiveTab('posts')}
          className={`pb-3 border-b-2 transition-all flex items-center gap-2 cursor-pointer ${
            activeTab === 'posts'
              ? 'border-gold-500 text-gold-400'
              : 'border-transparent text-slate-500 hover:text-slate-200'
          }`}
        >
          <MessageCircle size={15} />
          <span>Trích xuất chi tiết bài đăng ({posts.length})</span>
        </button>
      </div>

      {activeTab === 'charts' ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="card-dark p-5 rounded-xl border border-white/10 shadow-xs">
              <div className="mb-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400">Tỷ lệ sắc thái thảo luận</h4>
                <p className="text-[11px] text-slate-400 mt-0.5">Phân bổ ý kiến tích cực, tiêu cực và trung lập</p>
              </div>
              <SentimentPieChart
                positive={analysis.positive_pct}
                negative={analysis.negative_pct}
                neutral={analysis.neutral_pct}
              />
            </div>

            <div className="card-dark p-5 rounded-xl border border-white/10 shadow-xs">
              <div className="mb-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400">Phân bố theo nền tảng</h4>
                <p className="text-[11px] text-slate-400 mt-0.5">Số lượng bài viết thu thập trên từng kênh</p>
              </div>
              <PlatformBarChart distribution={analysis.platform_distribution || {}} />
            </div>
          </div>

          <div className="card-dark p-5 rounded-xl border border-white/10 shadow-xs">
            <div className="mb-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400">Biến động xu hướng thảo luận</h4>
              <p className="text-[11px] text-slate-400 mt-0.5">Diễn biến dư luận trong chu kỳ 30 ngày qua</p>
            </div>
            <TrendLineChart data={analysis.trend_data || []} />
          </div>

          <div className="card-dark p-5 rounded-xl border border-white/10 shadow-xs">
            <div className="mb-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400">Chủ đề thảo luận nổi bật (Word Cloud)</h4>
              <p className="text-[11px] text-slate-400 mt-0.5">Các từ khóa có tần suất xuất hiện cao nhất trong bài viết</p>
            </div>
            <WordCloudChart keywords={analysis.top_keywords || []} />
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Post Filter Bar */}
          <div className="bg-white p-4 rounded-xl border border-white/10 shadow-xs flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="relative flex-1 min-w-[200px] max-w-sm">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchPost}
                onChange={(e) => setSearchPost(e.target.value)}
                placeholder="Tìm từ khóa trong bài (vd: sổ đỏ, tiện ích, kẹt xe...)"
                className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1.5 bg-[#0A0E1A] px-2 py-1 rounded-lg border border-white/10">
                <Filter size={12} className="text-slate-500" />
                <span className="text-slate-500">Sắc thái:</span>
                <select
                  value={sentimentFilter}
                  onChange={(e: any) => setSentimentFilter(e.target.value)}
                  className="bg-transparent font-semibold text-slate-300 focus:outline-none cursor-pointer"
                >
                  <option value="all">Tất cả</option>
                  <option value="positive">Tích cực</option>
                  <option value="negative">Tiêu cực</option>
                  <option value="neutral">Trung lập</option>
                </select>
              </div>

              <div className="flex items-center gap-1.5 bg-[#0A0E1A] px-2 py-1 rounded-lg border border-white/10">
                <span className="text-slate-500">Nền tảng:</span>
                <select
                  value={platformFilter}
                  onChange={(e) => setPlatformFilter(e.target.value)}
                  className="bg-transparent font-semibold text-slate-300 focus:outline-none cursor-pointer"
                >
                  <option value="all">Tất cả kênh</option>
                  <option value="facebook">Facebook</option>
                  <option value="forum">Diễn đàn BĐS</option>
                  <option value="twitter">X (Twitter)</option>
                </select>
              </div>

              <div className="flex items-center gap-1.5 bg-[#0A0E1A] px-2 py-1 rounded-lg border border-white/10">
                <ArrowUpDown size={12} className="text-slate-500" />
                <span className="text-slate-500">Sắp xếp:</span>
                <select
                  value={sortBy}
                  onChange={(e: any) => setSortBy(e.target.value)}
                  className="bg-transparent font-semibold text-slate-300 focus:outline-none cursor-pointer"
                >
                  <option value="likes">Tương tác cao nhất</option>
                  <option value="score">Độ cảm xúc mạnh nhất</option>
                  <option value="latest">Mới nhất</option>
                </select>
              </div>
            </div>
          </div>

          {/* Posts Table */}
          <div className="card-dark border border-white/5 shadow-dark overflow-hidden">
            <div className="p-3 bg-[#0A0E1A] border-b border-white/10 text-xs text-slate-500 font-medium">
              Hiển thị {filteredPosts.length} / {posts.length} bài thảo luận
            </div>
            {filteredPosts.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-white text-slate-600 font-semibold uppercase tracking-wider border-b border-white/10">
                    <tr>
                      <th className="py-3 px-4">Kênh</th>
                      <th className="py-3 px-4">Tác giả</th>
                      <th className="py-3 px-4">Nội dung bài viết</th>
                      <th className="py-3 px-4">Cảm xúc</th>
                      <th className="py-3 px-4">Điểm</th>
                      <th className="py-3 px-4">Tương tác</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredPosts.map((post) => (
                      <tr key={post.id} className="hover:bg-[#0A0E1A]/60 transition-colors">
                        <td className="py-3 px-4">
                          <span className="font-medium text-slate-300 bg-white/5 px-2 py-0.5 rounded border border-white/10 uppercase text-[10px]">
                            {post.platform}
                          </span>
                        </td>
                        <td className="py-3 px-4 font-semibold text-slate-200 whitespace-nowrap">
                          {post.author || 'Người dùng'}
                        </td>
                        <td className="py-3 px-4 text-slate-600 max-w-lg leading-relaxed">
                          {post.content}
                        </td>
                        <td className="py-3 px-4">
                          <span className={`inline-flex px-2 py-0.5 rounded text-[11px] font-semibold ${
                            post.sentiment === 'positive' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                            post.sentiment === 'negative' ? 'bg-rose-50 text-rose-700 border border-rose-200' :
                            'bg-white/5 text-slate-600 border border-white/10'
                          }`}>
                            {post.sentiment === 'positive' ? 'Tích cực' : post.sentiment === 'negative' ? 'Tiêu cực' : 'Trung lập'}
                          </span>
                        </td>
                        <td className="py-3 px-4 font-mono font-medium text-slate-300">
                          {post.sentiment_score}
                        </td>
                        <td className="py-3 px-4 text-slate-500 whitespace-nowrap">
                          <span className="flex items-center gap-3 text-[11px]">
                            <span className="flex items-center gap-1"><ThumbsUp size={12}/> {post.likes}</span>
                            <span className="flex items-center gap-1"><MessageCircle size={12}/> {post.comments}</span>
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-12 text-slate-400 text-xs">
                Không tìm thấy bài viết nào khớp với bộ lọc hiện tại.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
