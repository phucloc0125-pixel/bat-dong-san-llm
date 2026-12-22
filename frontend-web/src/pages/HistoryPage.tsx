import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, ArrowUpRight, Search, FileDown, Table as TableIcon, AlertTriangle, Building2 } from 'lucide-react';
import { analysisApi } from '../api/analysisApi';
import { AnalysisSummaryItem } from '../types';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';

export const HistoryPage: React.FC = () => {
  const [analyses, setAnalyses] = useState<AnalysisSummaryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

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

  useEffect(() => {
    fetchList();
  }, []);

  const handleDelete = async (id: number) => {
    if (!window.confirm('Xác nhận xóa bản ghi phân tích này khỏi hệ thống?')) return;
    try {
      await analysisApi.delete(id);
      setAnalyses(analyses.filter(a => a.id !== id));
    } catch {
      alert('Không thể xóa bản ghi');
    }
  };

  const filtered = analyses.filter(a =>
    a.keyword.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <LoadingSpinner text="Đang tải danh mục báo cáo..." />;

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-white/5">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="gold-line" />
            <span className="text-[11px] font-bold text-gold-400 uppercase tracking-widest">
              Data Warehouse
            </span>
          </div>
          <h1 className="text-xl font-bold text-white tracking-tight">Kho Báo Cáo & Dữ Liệu BĐS</h1>
          <p className="text-xs text-slate-400 mt-0.5">Tra cứu, xem lại và xuất báo cáo dữ liệu thị trường</p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Lọc theo tên dự án..."
            className="input-dark pl-9 py-2 text-xs"
          />
        </div>
      </div>

      <div className="card-dark overflow-hidden border border-white/5">
        {filtered.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left table-dark">
              <thead>
                <tr>
                  <th>Tên dự án</th>
                  <th>Nguồn quét</th>
                  <th>Tổng mẫu</th>
                  <th>Tích cực</th>
                  <th>Tiêu cực</th>
                  <th>Đánh giá rủi ro</th>
                  <th>Ngày tạo</th>
                  <th className="text-right">Tác vụ</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((item) => (
                  <tr key={item.id}>
                    <td className="font-semibold text-white">
                      {item.keyword}
                    </td>
                    <td className="text-[11px] text-slate-400 uppercase">
                      {item.platforms.join(', ')}
                    </td>
                    <td className="text-slate-300 font-medium">
                      {item.total_posts} bài
                    </td>
                    <td>
                      <span className="badge-green">
                        {item.positive_pct}%
                      </span>
                    </td>
                    <td>
                      <span className={item.negative_pct > 30 ? 'badge-red' : 'badge-gold'}>
                        {item.negative_pct}%
                      </span>
                    </td>
                    <td>
                      {item.crisis_detected === 1 ? (
                        <span className="badge-red flex items-center gap-1 w-fit">
                          <AlertTriangle size={11} /> Báo động
                        </span>
                      ) : (
                        <span className="text-[11px] text-slate-400 font-medium">Bình thường</span>
                      )}
                    </td>
                    <td className="text-slate-500 text-[11px]">
                      {new Date(item.created_at).toLocaleDateString('vi-VN')}
                    </td>
                    <td className="text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <Link
                          to={`/analysis/${item.id}`}
                          className="px-2.5 py-1 text-gold-400 hover:text-gold-300 hover:bg-gold-500/10 rounded-lg text-xs font-semibold transition-colors"
                          title="Xem chi tiết"
                        >
                          Xem báo cáo
                        </Link>
                        <button
                          onClick={() => analysisApi.exportPdf(item.id, item.keyword)}
                          className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg cursor-pointer transition-colors"
                          title="Xuất PDF"
                        >
                          <FileDown size={14} />
                        </button>
                        <button
                          onClick={() => analysisApi.exportExcel(item.id, item.keyword)}
                          className="p-1.5 text-slate-400 hover:text-emerald-400 hover:bg-emerald-500/10 rounded-lg cursor-pointer transition-colors"
                          title="Xuất Excel"
                        >
                          <TableIcon size={14} />
                        </button>
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="p-1.5 text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg cursor-pointer transition-colors"
                          title="Xóa"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-16 text-xs text-slate-500">
            Không có báo cáo nào khớp với tìm kiếm
          </div>
        )}
      </div>
    </div>
  );
};
