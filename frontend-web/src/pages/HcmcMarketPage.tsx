import React, { useEffect, useState, useMemo } from 'react';
import {
  MapPin,
  TrendingUp,
  TrendingDown,
  Building2,
  Trees,
  Home,
  FileSpreadsheet,
  BookOpen,
  ExternalLink,
  Filter,
  BarChart3,
  LineChart as LineChartIcon,
  Info,
  ArrowUpRight,
  ArrowDownRight,
  Layers,
  CheckCircle2,
  PieChart as PieChartIcon,
  ZoomIn,
  Edit3,
  RotateCcw,
  Save,
  X,
  Check
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  Cell,
  ReferenceLine,
  LabelList
} from 'recharts';
import { dashboardApi } from '../api/dashboardApi';
import { HcmcMarketResponse } from '../types';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';

type PropertyTypeKey = 'tho_cu' | 'nong_nghiep' | 'chung_cu';

const REGION_FILTERS = [
  { code: 'ALL', label: 'Tất cả TP.HCM (5 Khu vực)' },
  { code: 'TRUNG_TAM', label: 'Khu Trung Tâm (Q.1, Bình Thạnh)' },
  { code: 'KHU_DONG', label: 'Khu Đông (TP. Thủ Đức)' },
  { code: 'KHU_NAM', label: 'Khu Nam (Q.7, Nhà Bè, Cần Giờ)' },
  { code: 'KHU_TAY', label: 'Khu Tây (Bình Tân, Bình Chánh)' },
  { code: 'KHU_BAC', label: 'Khu Bắc (Củ Chi, Hóc Môn)' },
];

const PROPERTY_TABS: { key: PropertyTypeKey; label: string; sub: string; icon: React.ReactNode }[] = [
  {
    key: 'tho_cu',
    label: 'Đất Thổ Cư & Đất Nền',
    sub: 'Giá thị trường vs NQ 87/2026',
    icon: <Home size={16} />,
  },
  {
    key: 'nong_nghiep',
    label: 'Đất Nông Nghiệp & Vườn',
    sub: 'Thị trường vs Khung giá NN 2026',
    icon: <Trees size={16} />,
  },
  {
    key: 'chung_cu',
    label: 'Căn Hộ Chung Cư',
    sub: 'Sơ cấp vs Thứ cấp (CBRE/DKRA)',
    icon: <Building2 size={16} />,
  },
];

const LINE_COLORS = ['#f59e0b', '#10b981', '#38bdf8', '#a78bfa', '#f43f5e'];

const SUPPLY_BY_REGION_PIE = [
  { name: 'Khu Đông (Thủ Đức)', value: 50, color: '#f59e0b' },
  { name: 'Khu Nam (Q.7, Nhà Bè, CG)', value: 35, color: '#10b981' },
  { name: 'Khu Tây (Bình Tân, BC)', value: 14, color: '#38bdf8' },
  { name: 'Trung Tâm (Q.1, Q.3)', value: 1, color: '#a78bfa' },
];

const INTEREST_BY_TYPE_PIE = [
  { name: 'Căn hộ Chung cư', value: 37, color: '#f59e0b' },
  { name: 'Đất nền & Thổ cư', value: 33, color: '#38bdf8' },
  { name: 'Nhà phố riêng lẻ', value: 22, color: '#10b981' },
  { name: 'Đất nông nghiệp / Vườn', value: 8, color: '#f43f5e' },
];

export const HcmcMarketPage: React.FC = () => {
  const [data, setData] = useState<HcmcMarketResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);
  const [selectedType, setSelectedType] = useState<PropertyTypeKey>('tho_cu');
  const [selectedRegion, setSelectedRegion] = useState<string>('ALL');
  const [lineMode, setLineMode] = useState<'pct' | 'price'>('pct');
  const [zoomExcludeQ1, setZoomExcludeQ1] = useState<boolean>(false);

  // State cho chức năng Cập nhật giá đất & tăng giảm khu vực
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editDistrictId, setEditDistrictId] = useState<string>('cu-chi');
  const [editPropertyType, setEditPropertyType] = useState<PropertyTypeKey>('tho_cu');
  const [savingUpdate, setSavingUpdate] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [formValues, setFormValues] = useState<{
    market_price_min: string;
    market_price_max: string;
    avg_price: string;
    state_price_2026: string;
    change_pct: string;
    primary_price: string;
    secondary_price: string;
    price_range: string;
    primary_change_pct: string;
    secondary_change_pct: string;
    analysis: string;
  }>({
    market_price_min: '',
    market_price_max: '',
    avg_price: '',
    state_price_2026: '',
    change_pct: '',
    primary_price: '',
    secondary_price: '',
    price_range: '',
    primary_change_pct: '',
    secondary_change_pct: '',
    analysis: '',
  });

  const populateFormFromDistrict = (districtId: string, propType: PropertyTypeKey, currentData?: HcmcMarketResponse | null) => {
    const src = currentData || data;
    if (!src) return;
    const dist = src.districts.find((d) => d.id === districtId) || src.districts[0];
    if (!dist) return;

    if (propType === 'chung_cu') {
      setFormValues({
        market_price_min: '',
        market_price_max: '',
        avg_price: '',
        state_price_2026: '',
        change_pct: String(dist.chung_cu.change_pct),
        primary_price: String(dist.chung_cu.primary_price),
        secondary_price: String(dist.chung_cu.secondary_price),
        price_range: dist.chung_cu.price_range,
        primary_change_pct: String(dist.chung_cu.primary_change_pct),
        secondary_change_pct: String(dist.chung_cu.secondary_change_pct),
        analysis: dist.chung_cu.analysis,
      });
    } else {
      const seg = dist[propType];
      setFormValues({
        market_price_min: String(seg.market_price_min),
        market_price_max: String(seg.market_price_max),
        avg_price: String(seg.avg_price),
        state_price_2026: seg.state_price_2026,
        change_pct: String(seg.change_pct),
        primary_price: '',
        secondary_price: '',
        price_range: '',
        primary_change_pct: '',
        secondary_change_pct: '',
        analysis: seg.analysis,
      });
    }
  };

  const openEditModal = (districtId?: string, propType?: PropertyTypeKey) => {
    const targetDist = districtId || (filteredDistricts[0]?.id ?? 'cu-chi');
    const targetType = propType || selectedType;
    setEditDistrictId(targetDist);
    setEditPropertyType(targetType);
    populateFormFromDistrict(targetDist, targetType);
    setIsEditModalOpen(true);
  };

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 4000);
  };

  const handleSaveDistrictUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setSavingUpdate(true);
      const payload: Record<string, any> = {
        property_type: editPropertyType,
        analysis: formValues.analysis,
      };
      if (editPropertyType === 'chung_cu') {
        payload.primary_price = parseFloat(formValues.primary_price) || 0;
        payload.secondary_price = parseFloat(formValues.secondary_price) || 0;
        payload.price_range = formValues.price_range;
        payload.primary_change_pct = parseFloat(formValues.primary_change_pct) || 0;
        payload.secondary_change_pct = parseFloat(formValues.secondary_change_pct) || 0;
      } else {
        payload.market_price_min = parseFloat(formValues.market_price_min) || 0;
        payload.market_price_max = parseFloat(formValues.market_price_max) || 0;
        payload.avg_price = parseFloat(formValues.avg_price) || 0;
        payload.state_price_2026 = formValues.state_price_2026;
        payload.change_pct = parseFloat(formValues.change_pct) || 0;
      }

      const updatedData = await dashboardApi.updateHcmcDistrict(editDistrictId, payload);
      setData(updatedData);
      setSelectedType(editPropertyType);
      setIsEditModalOpen(false);
      const distName = updatedData.districts.find((d) => d.id === editDistrictId)?.district || editDistrictId;
      showToast(`Đã cập nhật giá đất & % tăng/giảm cho ${distName} — Toàn bộ biểu đồ đã đồng bộ!`);
    } catch (err) {
      console.error('Lỗi khi cập nhật giá đất:', err);
      alert('Không thể lưu cập nhật. Vui lòng kiểm tra lại kết nối Backend.');
    } finally {
      setSavingUpdate(false);
    }
  };

  const handleResetDefaults = async () => {
    try {
      setSavingUpdate(true);
      const resetData = await dashboardApi.resetHcmcMarket();
      setData(resetData);
      setIsEditModalOpen(false);
      showToast('Đã khôi phục toàn bộ số liệu TP.HCM về chuẩn gốc (NQ 87/2025, Batdongsan.com.vn, CBRE).');
    } catch (err) {
      console.error('Lỗi khôi phục dữ liệu:', err);
    } finally {
      setSavingUpdate(false);
    }
  };

  useEffect(() => {
    const fetchMarket = async () => {
      try {
        setLoading(true);
        const res = await dashboardApi.getHcmcMarket('ALL');
        setData(res);
      } catch (err) {
        console.error('Lỗi tải dữ liệu TP.HCM:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchMarket();
  }, []);

  const handleExportExcel = async () => {
    try {
      setExporting(true);
      await dashboardApi.downloadHcmcExcel();
    } catch (err) {
      console.error('Lỗi xuất file Excel:', err);
    } finally {
      setExporting(false);
    }
  };

  const filteredDistricts = useMemo(() => {
    if (!data) return [];
    if (selectedRegion === 'ALL') return data.districts;
    return data.districts.filter((d) => d.region_code === selectedRegion);
  }, [data, selectedRegion]);

  const formatShortDistrict = (district: string) =>
    district
      .replace('TP. Thủ Đức (Lõi Q.2 cũ)', 'TĐ (Q.2 cũ)')
      .replace('TP. Thủ Đức (Q.9 & Thủ Đức cũ)', 'TĐ (Q.9 cũ)')
      .replace('Huyện ', 'H. ')
      .replace('Quận ', 'Q.')
      .replace('Q. Bình Thạnh', 'Bình Thạnh');

  // Chart 1: % Tăng / Giảm theo Quận Huyện (sorted from highest positive to deepest negative)
  const changeBarData = useMemo(() => {
    const mapped = filteredDistricts
      .map((d) => {
        if (selectedType === 'tho_cu') {
          return {
            name: formatShortDistrict(d.district),
            fullName: d.district,
            region: d.region,
            change: d.tho_cu.change_pct,
            labelStr: `${d.tho_cu.change_pct > 0 ? '+' : ''}${d.tho_cu.change_pct}%`,
            avgPrice: d.tho_cu.avg_price,
            trend: d.tho_cu.trend,
          };
        }
        if (selectedType === 'nong_nghiep') {
          return {
            name: formatShortDistrict(d.district),
            fullName: d.district,
            region: d.region,
            change: d.nong_nghiep.change_pct,
            labelStr: `${d.nong_nghiep.change_pct > 0 ? '+' : ''}${d.nong_nghiep.change_pct}%`,
            avgPrice: d.nong_nghiep.avg_price,
            trend: d.nong_nghiep.trend,
          };
        }
        return {
          name: formatShortDistrict(d.district),
          fullName: d.district,
          region: d.region,
          change: d.chung_cu.change_pct,
          primaryChange: d.chung_cu.primary_change_pct,
          secondaryChange: d.chung_cu.secondary_change_pct,
          primaryLabel: `${d.chung_cu.primary_change_pct > 0 ? '+' : ''}${d.chung_cu.primary_change_pct}%`,
          secondaryLabel: `${d.chung_cu.secondary_change_pct > 0 ? '+' : ''}${d.chung_cu.secondary_change_pct}%`,
          avgPrice: d.chung_cu.primary_price,
          trend: d.chung_cu.trend,
        };
      })
      .filter((item) => !(selectedType === 'nong_nghiep' && item.avgPrice === 0 && item.change === 0) && !(selectedType === 'chung_cu' && item.avgPrice === 0));

    return mapped.sort((a, b) => b.change - a.change);
  }, [filteredDistricts, selectedType]);

  // Chart 2: Horizontal Bar Chart Đơn giá (tr/m²), sorted descending
  const priceBarData = useMemo(() => {
    const mapped = filteredDistricts
      .filter((d) => !(zoomExcludeQ1 && selectedType === 'tho_cu' && d.id === 'quan-1'))
      .map((d) => {
        const shortName = formatShortDistrict(d.district);
        if (selectedType === 'tho_cu') {
          return {
            name: shortName,
            fullName: d.district,
            minPrice: d.tho_cu.market_price_min,
            avgPrice: d.tho_cu.avg_price,
            sortKey: d.tho_cu.avg_price,
          };
        }
        if (selectedType === 'nong_nghiep') {
          return {
            name: shortName,
            fullName: d.district,
            avgMarket: d.nong_nghiep.avg_price,
            maxMarket: d.nong_nghiep.market_price_max,
            sortKey: d.nong_nghiep.avg_price,
          };
        }
        return {
          name: shortName,
          fullName: d.district,
          primaryPrice: d.chung_cu.primary_price,
          secondaryPrice: d.chung_cu.secondary_price,
          sortKey: d.chung_cu.primary_price,
        };
      })
      .filter((item) => item.sortKey > 0)
      .sort((a, b) => b.sortKey - a.sortKey);

    return mapped;
  }, [filteredDistricts, selectedType, zoomExcludeQ1]);

  // Chart 3: Time-series Area/Line Chart
  const lineSeriesKeys = useMemo(() => {
    if (!data) return [];
    const arr = data.quarterly_trends[selectedType] || [];
    if (arr.length === 0) return [];
    return Object.keys(arr[0]).filter((k) => k !== 'quarter');
  }, [data, selectedType]);

  const lineChartData = useMemo(() => {
    if (!data) return [];
    const raw = data.quarterly_trends[selectedType] || [];
    if (raw.length === 0 || lineMode === 'price') return raw;
    const base = raw[0];
    return raw.map((row) => {
      const next: Record<string, any> = { quarter: row.quarter };
      lineSeriesKeys.forEach((k) => {
        const bVal = Number(base[k] || 0);
        const curVal = Number(row[k] || 0);
        next[k] = bVal > 0 ? Number((((curVal - bVal) / bVal) * 100).toFixed(1)) : 0;
      });
      return next;
    });
  }, [data, selectedType, lineMode, lineSeriesKeys]);

  if (loading) return <LoadingSpinner text="Đang tổng hợp dữ liệu thị trường TP.HCM..." />;
  if (!data) return <div className="text-center py-12 text-slate-400">Không tải được dữ liệu TP.HCM</div>;

  const activeSummary = data.summary[selectedType];

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Toast thông báo cập nhật thành công */}
      {toastMsg && (
        <div className="bg-emerald-600/95 backdrop-blur-md text-white px-4 py-3 rounded-xl shadow-2xl border border-emerald-400/40 flex items-center justify-between text-xs font-bold animate-fadeIn">
          <div className="flex items-center gap-2">
            <Check size={16} className="text-emerald-200 shrink-0" />
            <span>{toastMsg}</span>
          </div>
          <button onClick={() => setToastMsg('')} className="text-white/80 hover:text-white cursor-pointer ml-4">
            <X size={15} />
          </button>
        </div>
      )}

      {/* Header Banner */}
      <div className="relative rounded-2xl overflow-hidden border border-amber-500/25 bg-[#0D121F] p-6 shadow-2xl">
        <div className="absolute inset-0 bg-pattern opacity-80 pointer-events-none" />
        <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/20 text-amber-400 border border-amber-500/30 uppercase tracking-wider">
                <MapPin size={12} /> Dữ Liệu Thật TP. Hồ Chí Minh (2025 – 2026)
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/25">
                Cập nhật lúc: {data.updated_at}
              </span>
            </div>
            <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight">
              Phân Tích Biến Động Giá Đất & Chung Cư <span className="text-gold-gradient">TP. Hồ Chí Minh</span>
            </h1>
            <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
              Tách biệt rõ ràng theo <strong className="text-amber-400">5 khu vực (Trung Tâm, Đông, Nam, Tây, Bắc)</strong> và{' '}
              <strong className="text-amber-400">3 loại hình (Đất Thổ Cư, Đất Nông Nghiệp, Căn Hộ Chung Cư)</strong> — Trực quan hóa bằng hệ thống biểu đồ Cột, Đường & Tròn chuẩn báo cáo nghiên cứu.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              onClick={() => openEditModal()}
              className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-extrabold text-xs rounded-xl shadow-gold-sm transition-all cursor-pointer active:scale-95"
            >
              <Edit3 size={15} />
              <span>Cập Nhật Giá Đất Khu Vực</span>
            </button>

            <button
              onClick={handleExportExcel}
              disabled={exporting}
              className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs rounded-xl shadow-lg transition-all cursor-pointer disabled:opacity-60"
            >
              <FileSpreadsheet size={16} />
              <span>{exporting ? 'Đang tạo Excel...' : 'Xuất Báo Cáo Excel (.xlsx)'}</span>
            </button>

            {data.has_custom_updates && (
              <button
                onClick={handleResetDefaults}
                disabled={savingUpdate}
                title="Khôi phục số liệu chuẩn gốc (NQ 87/2025, Batdongsan.com.vn, CBRE)"
                className="flex items-center gap-1.5 px-3 py-2.5 bg-[#131B2E] hover:bg-rose-500/20 text-slate-300 hover:text-rose-300 border border-white/10 hover:border-rose-500/40 font-bold text-xs rounded-xl transition-all cursor-pointer"
              >
                <RotateCcw size={14} />
                <span>Khôi phục gốc</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Property Type Switcher (3 Loại Đất / BĐS) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {PROPERTY_TABS.map((tab) => {
          const isActive = selectedType === tab.key;
          const summaryItem = data.summary[tab.key];
          return (
            <button
              key={tab.key}
              onClick={() => setSelectedType(tab.key)}
              className={`text-left p-4 rounded-xl border transition-all cursor-pointer ${
                isActive
                  ? 'bg-gradient-to-br from-amber-500/20 via-[#131B2E] to-[#0D121F] border-amber-500 shadow-gold-sm'
                  : 'bg-[#0D121F]/90 border-white/10 hover:border-amber-500/40'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className={`flex items-center gap-2 font-bold text-sm ${isActive ? 'text-amber-400' : 'text-white'}`}>
                  {tab.icon}
                  <span>{tab.label}</span>
                </div>
                {isActive && (
                  <span className="px-2 py-0.5 text-[10px] font-bold bg-amber-500 text-slate-950 rounded-full">
                    Đang xem
                  </span>
                )}
              </div>
              <div className="text-xs font-bold text-slate-200">{summaryItem.avg_market_range}</div>
              <div className="text-[11px] text-slate-400 mt-1 line-clamp-1">{tab.sub}</div>
            </button>
          );
        })}
      </div>

      {/* Active Segment Overview KPI Strip */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-[#0D121F] p-4 rounded-xl border border-white/10">
          <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">Phân khúc đang xem</div>
          <div className="text-base font-black text-amber-400 mt-1">{activeSummary.title}</div>
          <div className="text-xs text-slate-300 mt-1">{activeSummary.avg_market_range}</div>
        </div>

        <div className="bg-[#0D121F] p-4 rounded-xl border border-emerald-500/25">
          <div className="text-[11px] uppercase tracking-wider text-emerald-400 font-semibold flex items-center gap-1">
            <TrendingUp size={13} /> Khu Vực Tăng Mạnh
          </div>
          <div className="text-sm font-bold text-white mt-1">{activeSummary.rising_leader}</div>
          <div className="text-[11px] text-slate-400 mt-1">Hưởng lợi hạ tầng & nhu cầu ở thực</div>
        </div>

        <div className="bg-[#0D121F] p-4 rounded-xl border border-rose-500/25">
          <div className="text-[11px] uppercase tracking-wider text-rose-400 font-semibold flex items-center gap-1">
            <TrendingDown size={13} /> Khu Vực Giảm Sâu
          </div>
          <div className="text-sm font-bold text-white mt-1">{activeSummary.declining_leader}</div>
          <div className="text-[11px] text-slate-400 mt-1">Áp lực xả hàng & siết phân lô</div>
        </div>

        <div className="bg-[#0D121F] p-4 rounded-xl border border-sky-500/25">
          <div className="text-[11px] uppercase tracking-wider text-sky-400 font-semibold flex items-center gap-1">
            <Info size={13} /> Tham chiếu Pháp lý 2026
          </div>
          <div className="text-xs font-semibold text-white mt-1 leading-relaxed">{activeSummary.state_price_note}</div>
        </div>
      </div>

      {/* Region Filter Bar */}
      <div className="bg-[#0D121F] p-4 rounded-xl border border-white/10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-wider">
          <Filter size={14} />
          <span>Lọc Theo Khu Vực TP.HCM:</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {REGION_FILTERS.map((rf) => (
            <button
              key={rf.code}
              onClick={() => setSelectedRegion(rf.code)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                selectedRegion === rf.code
                  ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-gold-sm'
                  : 'bg-[#131B2E] text-slate-300 border-white/10 hover:border-amber-500/40 hover:text-white'
              }`}
            >
              {rf.label}
            </button>
          ))}
        </div>
      </div>

      {/* ROW 1 OF VISUALIZATIONS: % Tăng/Giảm (Vertical Bar with Labels) + Đơn Giá (Horizontal Bar Ranked) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: % Tăng / Giảm Giá */}
        <div className="bg-[#0D121F] p-5 rounded-2xl border border-white/10 shadow-xl">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2 uppercase tracking-wide">
                <BarChart3 size={16} className="text-amber-400" />
                <span>
                  {selectedType === 'chung_cu'
                    ? 'Biểu Đồ 1: Tăng/Giảm Chung Cư Sơ Cấp vs Thứ Cấp (%)'
                    : `Biểu Đồ 1: Tốc Độ Tăng / Giảm Theo Quận Huyện (%)`}
                </span>
              </h3>
              <p className="text-[11px] text-slate-400 mt-1">
                {selectedType === 'chung_cu'
                  ? 'So sánh trực tiếp giá Sơ Cấp (Chủ đầu tư) và Thứ Cấp (Chuyển nhượng)'
                  : `Sắp xếp từ khu vực TĂNG mạnh nhất (Xanh) đến GIẢM sâu nhất (Đỏ) — ${activeSummary.title}`}
              </p>
            </div>
          </div>

          <div className="w-full h-[360px]">
            {changeBarData.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 rounded-xl bg-[#0A0E1A] border border-dashed border-amber-500/30">
                <div className="w-12 h-12 rounded-full bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-3">
                  <Trees size={22} />
                </div>
                <h4 className="text-sm font-bold text-white mb-1.5">
                  Không phát sinh giao dịch {activeSummary.title} tại khu vực này
                </h4>
                <p className="text-xs text-slate-400 max-w-md leading-relaxed mb-4">
                  Khu vực lõi đô thị (như Quận 1, Bình Thạnh) đã đô thị hóa 100%, không còn quỹ đất nông nghiệp giao dịch thương mại trên thị trường (chỉ có bảng giá đất xen cài tham chiếu 1,2 – 2,2 tr/m² theo NQ 87/2026).
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  <button
                    onClick={() => setSelectedRegion('ALL')}
                    className="px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-500 text-slate-950 hover:bg-amber-400 transition-colors cursor-pointer"
                  >
                    Xem Toàn TP.HCM
                  </button>
                  <button
                    onClick={() => setSelectedType('tho_cu')}
                    className="px-3 py-1.5 rounded-lg text-xs font-bold bg-[#131B2E] text-amber-400 border border-amber-500/30 hover:border-amber-400 transition-colors cursor-pointer"
                  >
                    Chuyển sang Đất Thổ Cư
                  </button>
                </div>
              </div>
            ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={changeBarData} margin={{ top: 24, right: 16, left: -12, bottom: 45 }}>
                <defs>
                  <linearGradient id="gradUp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#34d399" stopOpacity={0.95} />
                    <stop offset="100%" stopColor="#059669" stopOpacity={0.75} />
                  </linearGradient>
                  <linearGradient id="gradDown" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#fb7185" stopOpacity={0.8} />
                    <stop offset="100%" stopColor="#e11d48" stopOpacity={0.95} />
                  </linearGradient>
                  <linearGradient id="gradGold" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#fbbf24" stopOpacity={0.95} />
                    <stop offset="100%" stopColor="#d97706" stopOpacity={0.75} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 10, fill: '#cbd5e1' }}
                  angle={-28}
                  textAnchor="end"
                  interval={0}
                  axisLine={{ stroke: '#334155' }}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: '#94a3b8' }}
                  unit="%"
                  axisLine={false}
                  tickLine={false}
                  domain={[(dataMin: number) => Math.min(0, dataMin), (dataMax: number) => Math.max(0, dataMax)]}
                  padding={{ top: 18, bottom: 18 }}
                />
                <ReferenceLine y={0} stroke="#94a3b8" strokeWidth={1.5} />
                <Tooltip
                  formatter={(value: number, name: string) => [`${value > 0 ? '+' : ''}${value}%`, name]}
                  labelFormatter={(label, payload) => {
                    const item = payload?.[0]?.payload;
                    return item ? `${item.fullName} (${item.region})` : label;
                  }}
                  contentStyle={{
                    backgroundColor: '#070A12',
                    borderColor: '#f59e0b',
                    borderRadius: '12px',
                    color: '#f8fafc',
                    fontSize: '12px',
                    boxShadow: '0 10px 25px rgba(0,0,0,0.6)',
                  }}
                />
                {selectedType === 'chung_cu' ? (
                  <>
                    <Legend verticalAlign="top" height={32} wrapperStyle={{ fontSize: '11px' }} />
                    <Bar dataKey="primaryChange" name="Giá Sơ Cấp (CĐT %)" fill="url(#gradUp)" maxBarSize={48} radius={[4, 4, 0, 0]}>
                      <LabelList
                        dataKey="primaryLabel"
                        content={(props: any) => {
                          const { x, y, width, height, value } = props;
                          const num = parseFloat(String(value));
                          const isNeg = num < 0;
                          const labelY = isNeg ? Math.max(y, y + height) + 12 : Math.min(y, y + height) - 5;
                          return (
                            <text x={x + width / 2} y={labelY} fill={isNeg ? '#fb7185' : '#34d399'} textAnchor="middle" fontSize={9.5} fontWeight="bold">
                              {value}
                            </text>
                          );
                        }}
                      />
                    </Bar>
                    <Bar dataKey="secondaryChange" name="Giá Thứ Cấp (Chuyển nhượng %)" fill="url(#gradDown)" maxBarSize={48} radius={[4, 4, 4, 4]}>
                      <LabelList
                        dataKey="secondaryLabel"
                        content={(props: any) => {
                          const { x, y, width, height, value } = props;
                          const num = parseFloat(String(value));
                          const isNeg = num < 0;
                          const labelY = isNeg ? Math.max(y, y + height) + 12 : Math.min(y, y + height) - 5;
                          return (
                            <text x={x + width / 2} y={labelY} fill={isNeg ? '#fb7185' : '#34d399'} textAnchor="middle" fontSize={9.5} fontWeight="bold">
                              {value}
                            </text>
                          );
                        }}
                      />
                    </Bar>
                  </>
                ) : (
                  <Bar dataKey="change" name="Biến động (%)" maxBarSize={56} radius={[5, 5, 5, 5]}>
                    {changeBarData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={entry.change > 0 ? 'url(#gradUp)' : entry.change < 0 ? 'url(#gradDown)' : 'url(#gradGold)'}
                      />
                    ))}
                    <LabelList
                      dataKey="labelStr"
                      content={(props: any) => {
                        const { x, y, width, height, value } = props;
                        const num = parseFloat(String(value));
                        const isNeg = num < 0;
                        const textY = isNeg ? Math.max(y, y + height) + 13 : Math.min(y, y + height) - 6;
                        return (
                          <text
                            x={x + width / 2}
                            y={textY}
                            fill={isNeg ? '#fb7185' : '#34d399'}
                            textAnchor="middle"
                            fontSize={10}
                            fontWeight="bold"
                          >
                            {value}
                          </text>
                        );
                      }}
                    />
                  </Bar>
                )}
              </BarChart>
            </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Chart 2: Horizontal Bar Chart Ranked by Price (tr/m²) */}
        <div className="bg-[#0D121F] p-5 rounded-2xl border border-white/10 shadow-xl">
          <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2 uppercase tracking-wide">
                <Layers size={16} className="text-amber-400" />
                <span>
                  {selectedType === 'chung_cu'
                    ? 'Biểu Đồ 2: Xếp Hạng Giá Chung Cư Sơ Cấp vs Thứ Cấp (tr/m²)'
                    : `Biểu Đồ 2: Xếp Hạng Đơn Giá Thị Trường — ${activeSummary.title}`}
                </span>
              </h3>
              <p className="text-[11px] text-slate-400 mt-1">
                Biểu đồ cột ngang xếp hạng từ cao xuống thấp (Đơn vị: Triệu đồng/m²)
              </p>
            </div>

            {selectedType === 'tho_cu' && (
              <button
                onClick={() => setZoomExcludeQ1(!zoomExcludeQ1)}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-all cursor-pointer ${
                  zoomExcludeQ1
                    ? 'bg-amber-500 text-slate-950 border-amber-400'
                    : 'bg-[#131B2E] text-amber-400 border-amber-500/30 hover:border-amber-400'
                }`}
                title="Ẩn Quận 1 (620 tr/m²) để dễ so sánh các quận/huyện còn lại"
              >
                <ZoomIn size={12} />
                <span>{zoomExcludeQ1 ? 'Đang ẩn Q.1 (Hiện tất cả)' : 'Phóng to ngoài Q.1'}</span>
              </button>
            )}
          </div>

          <div className="w-full h-[360px]">
            {priceBarData.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 rounded-xl bg-[#0A0E1A] border border-dashed border-amber-500/30">
                <div className="w-12 h-12 rounded-full bg-sky-500/15 border border-sky-500/30 flex items-center justify-center text-sky-400 mb-3">
                  <Info size={22} />
                </div>
                <h4 className="text-sm font-bold text-white mb-1.5">
                  Chưa có dữ liệu đơn giá {activeSummary.title} tại khu vực này
                </h4>
                <p className="text-xs text-slate-400 max-w-md leading-relaxed mb-4">
                  Do đặc thù đô thị hóa hoàn chỉnh tại Khu Trung Tâm, loại hình đất nông nghiệp chỉ phát sinh nhiều tại Khu Bắc (Củ Chi, Hóc Môn), Khu Tây (Bình Chánh) và Khu Nam (Nhà Bè, Cần Giờ).
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  <button
                    onClick={() => setSelectedRegion('KHU_BAC')}
                    className="px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30 transition-colors cursor-pointer"
                  >
                    Xem Khu Bắc (Củ Chi, Hóc Môn)
                  </button>
                  <button
                    onClick={() => setSelectedRegion('ALL')}
                    className="px-3 py-1.5 rounded-lg text-xs font-bold bg-[#131B2E] text-slate-200 border border-white/15 hover:border-amber-400 transition-colors cursor-pointer"
                  >
                    Hiện tất cả 5 khu vực
                  </button>
                </div>
              </div>
            ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                layout="vertical"
                data={priceBarData}
                margin={{ top: 5, right: 48, left: 10, bottom: 5 }}
              >
                <defs>
                  <linearGradient id="horizGold" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#d97706" stopOpacity={0.85} />
                    <stop offset="100%" stopColor="#fbbf24" stopOpacity={1} />
                  </linearGradient>
                  <linearGradient id="horizSky" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#0284c7" stopOpacity={0.8} />
                    <stop offset="100%" stopColor="#38bdf8" stopOpacity={1} />
                  </linearGradient>
                  <linearGradient id="horizGreen" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#059669" stopOpacity={0.8} />
                    <stop offset="100%" stopColor="#34d399" stopOpacity={1} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#1e293b" />
                <XAxis type="number" tick={{ fontSize: 10, fill: '#94a3b8' }} unit=" tr" axisLine={{ stroke: '#334155' }} />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={110}
                  tick={{ fontSize: 11, fill: '#e2e8f0', fontWeight: 600 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  formatter={(value: number, name: string) => [`${value} triệu/m²`, name]}
                  labelFormatter={(label, payload) => payload?.[0]?.payload?.fullName || label}
                  contentStyle={{
                    backgroundColor: '#070A12',
                    borderColor: '#f59e0b',
                    borderRadius: '12px',
                    color: '#f8fafc',
                    fontSize: '12px',
                  }}
                />
                <Legend verticalAlign="top" height={30} wrapperStyle={{ fontSize: '11px' }} />

                {selectedType === 'tho_cu' && (
                  <>
                    <Bar dataKey="avgPrice" name="Giá trung bình (tr/m²)" fill="url(#horizGold)" radius={[0, 5, 5, 0]} barSize={13}>
                      <LabelList dataKey="avgPrice" position="right" fill="#fbbf24" fontSize={10} fontWeight="bold" formatter={(v: number) => `${v}tr`} />
                    </Bar>
                    <Bar dataKey="minPrice" name="Giá thấp nhất (tr/m²)" fill="url(#horizSky)" radius={[0, 5, 5, 0]} barSize={10} />
                  </>
                )}

                {selectedType === 'nong_nghiep' && (
                  <>
                    <Bar dataKey="maxMarket" name="Giá cao nhất TT (tr/m²)" fill="url(#horizGold)" radius={[0, 5, 5, 0]} barSize={14}>
                      <LabelList dataKey="maxMarket" position="right" fill="#fbbf24" fontSize={10} fontWeight="bold" formatter={(v: number) => `${v}tr`} />
                    </Bar>
                    <Bar dataKey="avgMarket" name="Giá TB thị trường (tr/m²)" fill="url(#horizGreen)" radius={[0, 5, 5, 0]} barSize={14}>
                      <LabelList dataKey="avgMarket" position="right" fill="#34d399" fontSize={10} fontWeight="bold" formatter={(v: number) => `${v}tr`} />
                    </Bar>
                  </>
                )}

                {selectedType === 'chung_cu' && (
                  <>
                    <Bar dataKey="primaryPrice" name="Giá Sơ Cấp CĐT (tr/m²)" fill="url(#horizGold)" radius={[0, 5, 5, 0]} barSize={13}>
                      <LabelList dataKey="primaryPrice" position="right" fill="#fbbf24" fontSize={10} fontWeight="bold" formatter={(v: number) => `${v}tr`} />
                    </Bar>
                    <Bar dataKey="secondaryPrice" name="Giá Thứ Cấp (tr/m²)" fill="url(#horizSky)" radius={[0, 5, 5, 0]} barSize={11}>
                      <LabelList dataKey="secondaryPrice" position="right" fill="#38bdf8" fontSize={10} fontWeight="bold" formatter={(v: number) => `${v}tr`} />
                    </Bar>
                  </>
                )}
              </BarChart>
            </ResponsiveContainer>
            )}
          </div>
        </div>
      </div>

      {/* ROW 2 OF VISUALIZATIONS: Area/Line Chart (2024 - 2026) */}
      <div className="bg-[#0D121F] p-5 rounded-2xl border border-white/10 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2 uppercase tracking-wide">
              <LineChartIcon size={16} className="text-amber-400" />
              <span>Biểu Đồ 3 (Đường & Vùng): Xu Hướng Tăng / Giảm 2024 – 2026 Theo 5 Khu Vực TP.HCM</span>
            </h3>
            <p className="text-[11px] text-slate-400 mt-1">
              Thể hiện rõ sự phân hóa theo thời gian: Khu Đông & Khu Nam tăng trưởng nhờ hạ tầng, trong khi Khu Bắc (Củ Chi / Hóc Môn) giảm sâu dưới mốc 0%
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setLineMode('pct')}
              className={`px-3 py-1.5 rounded-lg text-[11px] font-bold border transition-all cursor-pointer ${
                lineMode === 'pct'
                  ? 'bg-amber-500 text-slate-950 border-amber-400'
                  : 'bg-[#131B2E] text-slate-300 border-white/10 hover:border-amber-500/40'
              }`}
            >
              % Tăng/Giảm (Từ Q1/2024)
            </button>
            <button
              onClick={() => setLineMode('price')}
              className={`px-3 py-1.5 rounded-lg text-[11px] font-bold border transition-all cursor-pointer ${
                lineMode === 'price'
                  ? 'bg-amber-500 text-slate-950 border-amber-400'
                  : 'bg-[#131B2E] text-slate-300 border-white/10 hover:border-amber-500/40'
              }`}
            >
              Đơn giá (tr/m²)
            </button>
          </div>
        </div>

        <div className="w-full h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={lineChartData} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
              <defs>
                {lineSeriesKeys.map((key, idx) => {
                  const color = LINE_COLORS[idx % LINE_COLORS.length];
                  return (
                    <linearGradient key={key} id={`areaGrad-${idx}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={color} stopOpacity={0.28} />
                      <stop offset="95%" stopColor={color} stopOpacity={0.0} />
                    </linearGradient>
                  );
                })}
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
              <XAxis dataKey="quarter" tick={{ fontSize: 11, fill: '#cbd5e1' }} axisLine={{ stroke: '#334155' }} />
              <YAxis
                tick={{ fontSize: 11, fill: '#94a3b8' }}
                unit={lineMode === 'pct' ? '%' : ' tr'}
                axisLine={false}
                tickLine={false}
              />
              {lineMode === 'pct' && <ReferenceLine y={0} stroke="#94a3b8" strokeDasharray="4 4" strokeWidth={1.5} />}
              <Tooltip
                formatter={(value: number, name: string) => [
                  lineMode === 'pct' ? `${value > 0 ? '+' : ''}${value}%` : `${value} triệu/m²`,
                  name,
                ]}
                contentStyle={{
                  backgroundColor: '#070A12',
                  borderColor: '#f59e0b',
                  borderRadius: '12px',
                  color: '#f8fafc',
                  fontSize: '12px',
                  boxShadow: '0 10px 25px rgba(0,0,0,0.6)',
                }}
              />
              <Legend verticalAlign="top" height={34} wrapperStyle={{ fontSize: '12px' }} />
              {lineSeriesKeys.map((key, idx) => {
                const color = LINE_COLORS[idx % LINE_COLORS.length];
                return (
                  <Area
                    key={key}
                    type="monotone"
                    dataKey={key}
                    stroke={color}
                    fill={`url(#areaGrad-${idx})`}
                    strokeWidth={3}
                    dot={{ r: 3.5, fill: color, strokeWidth: 1.5, stroke: '#0D121F' }}
                    activeDot={{ r: 6 }}
                  />
                );
              })}
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ROW 3 OF VISUALIZATIONS: Donut Charts (Cơ cấu Thị Phần Nguồn Cung & Mức Độ Quan Tâm) */}
      <div className="bg-[#0D121F] p-5 rounded-2xl border border-white/10 shadow-xl">
        <div className="mb-4 border-b border-white/10 pb-3">
          <h3 className="text-sm font-bold text-white flex items-center gap-2 uppercase tracking-wide">
            <PieChartIcon size={16} className="text-amber-400" />
            <span>Biểu Đồ 4 (Tròn Donut): Tỷ Trọng Nguồn Cung & Nhu Cầu Tìm Kiếm Thực Tế TP.HCM</span>
          </h3>
          <p className="text-[11px] text-slate-400 mt-1">
            Số liệu thống kê phân bổ thị phần nguồn cung mới (CBRE / Savills) và tỷ lệ tìm kiếm theo loại đất (Batdongsan.com.vn)
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Donut 1 */}
          <div className="bg-[#0A0E1A] p-4 rounded-xl border border-white/5">
            <div className="text-xs font-bold text-amber-400 uppercase tracking-wider text-center mb-1">
              Thị Phần Nguồn Cung Mới Theo Khu Vực (CBRE)
            </div>
            <div className="text-[11px] text-slate-400 text-center mb-2">
              Khu Đông & Khu Nam chiếm tới 85% nguồn cung mới TP.HCM
            </div>
            <div className="w-full h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart margin={{ top: 16, right: 16, bottom: 8, left: 16 }}>
                  <Pie
                    data={SUPPLY_BY_REGION_PIE}
                    cx="50%"
                    cy="48%"
                    innerRadius={48}
                    outerRadius={72}
                    paddingAngle={4}
                    dataKey="value"
                    label={({ value }) => `${value}%`}
                  >
                    {SUPPLY_BY_REGION_PIE.map((entry, idx) => (
                      <Cell key={idx} fill={entry.color} stroke="#0A0E1A" strokeWidth={2} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(val: number) => [`${val}%`, 'Tỷ trọng']}
                    contentStyle={{ backgroundColor: '#070A12', borderColor: '#f59e0b', borderRadius: '10px', color: '#fff', fontSize: '12px' }}
                  />
                  <Legend verticalAlign="bottom" height={36} wrapperStyle={{ fontSize: '11px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Donut 2 */}
          <div className="bg-[#0A0E1A] p-4 rounded-xl border border-white/5">
            <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider text-center mb-1">
              Mức Độ Quan Tâm Theo Loại Hình (Batdongsan.com.vn)
            </div>
            <div className="text-[11px] text-slate-400 text-center mb-2">
              Chung cư (37%) và Đất thổ cư/Đất nền (33%) dẫn đầu nhu cầu
            </div>
            <div className="w-full h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart margin={{ top: 16, right: 16, bottom: 8, left: 16 }}>
                  <Pie
                    data={INTEREST_BY_TYPE_PIE}
                    cx="50%"
                    cy="48%"
                    innerRadius={48}
                    outerRadius={72}
                    paddingAngle={4}
                    dataKey="value"
                    label={({ value }) => `${value}%`}
                  >
                    {INTEREST_BY_TYPE_PIE.map((entry, idx) => (
                      <Cell key={idx} fill={entry.color} stroke="#0A0E1A" strokeWidth={2} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(val: number) => [`${val}%`, 'Mức độ quan tâm']}
                    contentStyle={{ backgroundColor: '#070A12', borderColor: '#f59e0b', borderRadius: '10px', color: '#fff', fontSize: '12px' }}
                  />
                  <Legend verticalAlign="bottom" height={36} wrapperStyle={{ fontSize: '11px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* Phân tích đối lập: Khu Vực Nào Tăng vs Khu Vực Nào Giảm */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Khu vực TĂNG */}
        <div className="bg-[#0D121F] rounded-2xl border border-emerald-500/30 overflow-hidden shadow-xl">
          <div className="p-4 bg-emerald-500/10 border-b border-emerald-500/20 flex items-center justify-between">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
              <TrendingUp size={18} />
              <span>NHÓM KHU VỰC & PHÂN KHÚC ĐANG TĂNG / GIỮ GIÁ</span>
            </div>
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
              {data.rising_zones.length} điểm sáng
            </span>
          </div>
          <div className="p-4 space-y-3">
            {data.rising_zones.map((z, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-[#131B2E] border border-white/5 hover:border-emerald-500/30 transition-all">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="font-bold text-white text-xs md:text-sm">{z.area}</div>
                    <div className="text-[11px] text-amber-400 font-semibold mt-0.5">{z.region} • {z.price}</div>
                  </div>
                  <span className="inline-flex items-center gap-0.5 px-2.5 py-1 rounded-full text-xs font-black bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 shrink-0">
                    <ArrowUpRight size={13} /> +{z.change_pct}%
                  </span>
                </div>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">{z.reason}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Khu vực GIẢM */}
        <div className="bg-[#0D121F] rounded-2xl border border-rose-500/30 overflow-hidden shadow-xl">
          <div className="p-4 bg-rose-500/10 border-b border-rose-500/20 flex items-center justify-between">
            <div className="flex items-center gap-2 text-rose-400 font-bold text-sm">
              <TrendingDown size={18} />
              <span>NHÓM KHU VỰC & PHÂN KHÚC ĐANG GIẢM / ĐIỀU CHỈNH</span>
            </div>
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-rose-500/20 text-rose-300">
              {data.declining_zones.length} vùng điều chỉnh
            </span>
          </div>
          <div className="p-4 space-y-3">
            {data.declining_zones.map((z, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-[#131B2E] border border-white/5 hover:border-rose-500/30 transition-all">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="font-bold text-white text-xs md:text-sm">{z.area}</div>
                    <div className="text-[11px] text-amber-400 font-semibold mt-0.5">{z.region} • {z.price}</div>
                  </div>
                  <span className="inline-flex items-center gap-0.5 px-2.5 py-1 rounded-full text-xs font-black bg-rose-500/20 text-rose-400 border border-rose-500/30 shrink-0">
                    <ArrowDownRight size={13} /> {z.change_pct}%
                  </span>
                </div>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">{z.reason}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bảng dữ liệu chi tiết theo từng Quận/Huyện */}
      <div className="bg-[#0D121F] rounded-2xl border border-white/10 shadow-2xl overflow-hidden">
        <div className="p-5 border-b border-white/10 bg-[#0A0E1A] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-bold text-white">
              Bảng Dữ Liệu Chi Tiết Từng Quận/Huyện TP.HCM — {activeSummary.title}
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Đối chiếu đơn giá giao dịch thực tế thị trường với Bảng giá đất Nhà nước (Nghị quyết 87/2025/NQ-HĐND)
            </p>
          </div>
          <span className="text-xs font-mono text-amber-400">Hiển thị {filteredDistricts.length} địa bàn</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-[#070A12] text-amber-400 font-bold uppercase tracking-wider border-b border-white/10">
                <th className="py-3.5 px-4">Khu Vực</th>
                <th className="py-3.5 px-4">Quận / Huyện</th>
                <th className="py-3.5 px-4">
                  {selectedType === 'chung_cu' ? 'Giá Sơ Cấp vs Thứ Cấp' : 'Giá Thị Trường Thực Tế'}
                </th>
                <th className="py-3.5 px-4">
                  {selectedType === 'chung_cu' ? 'Biên Độ Giá Chung Cư' : 'Bảng Giá Nhà Nước (NQ 87/2026)'}
                </th>
                <th className="py-3.5 px-4">Tăng / Giảm (%)</th>
                <th className="py-3.5 px-4 min-w-[260px]">Phân Tích Chi Tiết & Nguyên Nhân</th>
                <th className="py-3.5 px-4 text-right">Cập Nhật</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredDistricts.map((d) => {
                const seg = d[selectedType];
                const pct = seg.change_pct;
                const isUp = pct > 0;
                const isDown = pct < 0;

                return (
                  <tr key={d.id} className="hover:bg-white/[0.03] transition-colors">
                    <td className="py-3.5 px-4 font-semibold text-amber-400 whitespace-nowrap">{d.region}</td>
                    <td className="py-3.5 px-4 font-bold text-white whitespace-nowrap">{d.district}</td>

                    {selectedType === 'chung_cu' ? (
                      <>
                        <td className="py-3.5 px-4 text-slate-200 font-mono">
                          {d.chung_cu.primary_price > 0 ? (
                            <div>
                              <div>Sơ cấp: <strong className="text-amber-300">{d.chung_cu.primary_price} tr/m²</strong></div>
                              <div className="text-slate-400">Thứ cấp: <strong className="text-sky-300">{d.chung_cu.secondary_price} tr/m²</strong></div>
                            </div>
                          ) : (
                            <span className="text-slate-500">Chưa có chung cư thương mại</span>
                          )}
                        </td>
                        <td className="py-3.5 px-4 text-slate-300 font-medium">{d.chung_cu.price_range}</td>
                      </>
                    ) : (
                      <>
                        <td className="py-3.5 px-4 text-slate-200 font-mono">
                          {(seg as any).avg_price > 0 ? (
                            <div>
                              <strong className="text-amber-300">{(seg as any).avg_price} tr/m² (TB)</strong>
                              <div className="text-[11px] text-slate-400">
                                ({(seg as any).market_price_min} – {(seg as any).market_price_max} tr/m²)
                              </div>
                            </div>
                          ) : (
                            <span className="text-slate-500">Không phát sinh giao dịch</span>
                          )}
                        </td>
                        <td className="py-3.5 px-4 text-slate-300">{(seg as any).state_price_2026}</td>
                      </>
                    )}

                    <td className="py-3.5 px-4 whitespace-nowrap">
                      {selectedType === 'chung_cu' && d.chung_cu.primary_price > 0 ? (
                        <div className="space-y-1">
                          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded font-bold text-[11px] ${
                            d.chung_cu.primary_change_pct >= 0
                              ? 'bg-emerald-500/15 text-emerald-400'
                              : 'bg-rose-500/15 text-rose-400'
                          }`}>
                            Sơ cấp: {d.chung_cu.primary_change_pct > 0 ? '+' : ''}{d.chung_cu.primary_change_pct}%
                          </span>
                          <br />
                          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded font-bold text-[11px] ${
                            d.chung_cu.secondary_change_pct >= 0
                              ? 'bg-emerald-500/15 text-emerald-400'
                              : 'bg-rose-500/15 text-rose-400'
                          }`}>
                            Thứ cấp: {d.chung_cu.secondary_change_pct > 0 ? '+' : ''}{d.chung_cu.secondary_change_pct}%
                          </span>
                        </div>
                      ) : (
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-bold ${
                          isUp
                            ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                            : isDown
                            ? 'bg-rose-500/15 text-rose-400 border border-rose-500/30'
                            : 'bg-slate-700/40 text-slate-300 border border-white/10'
                        }`}>
                          {isUp ? <TrendingUp size={12} /> : isDown ? <TrendingDown size={12} /> : null}
                          {pct > 0 ? `+${pct}%` : `${pct}%`} ({seg.trend})
                        </span>
                      )}
                    </td>

                    <td className="py-3.5 px-4 text-slate-300 leading-relaxed">{seg.analysis}</td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <button
                        onClick={() => openEditModal(d.id, selectedType)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-[#131B2E] hover:bg-amber-500 hover:text-slate-950 text-amber-400 font-bold text-[11px] rounded-lg border border-amber-500/30 transition-all cursor-pointer"
                        title={`Cập nhật giá ${d.district}`}
                      >
                        <Edit3 size={12} />
                        <span>Sửa giá</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Khối Nguồn Dữ Liệu & Cơ Sở Phương Pháp ("Thông tin dựa vào đâu?") */}
      <div className="bg-[#0D121F] rounded-2xl border border-amber-500/25 p-6 shadow-xl space-y-4">
        <div className="flex items-center gap-2.5 border-b border-white/10 pb-3">
          <BookOpen size={20} className="text-amber-400" />
          <div>
            <h3 className="text-base font-bold text-white uppercase tracking-wide">
              Cơ Sở Dữ Liệu & Nguồn Tham Chiếu Chính Thức ("Dữ liệu dựa vào đâu?")
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Minh bạch nguồn số liệu dùng để tính toán biểu đồ và bảng đối soát TP.HCM
            </p>
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-[#131B2E] border border-amber-500/20 text-xs text-slate-200 leading-relaxed flex items-start gap-2.5">
          <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
          <span>{data.methodology_note}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {data.sources.map((src) => (
            <div key={src.id} className="p-4 rounded-xl bg-[#0A0E1A] border border-white/10 hover:border-amber-500/30 transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-amber-500/15 text-amber-400 border border-amber-500/25">
                    {src.type}
                  </span>
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[11px] text-sky-400 hover:text-sky-300 flex items-center gap-1"
                  >
                    <span>Truy cập</span>
                    <ExternalLink size={11} />
                  </a>
                </div>
                <h4 className="font-bold text-white text-sm">{src.name}</h4>
                <p className="text-xs text-slate-400 mt-1.5">{src.scope}</p>
              </div>
              <div className="mt-3 pt-2.5 border-t border-white/5 text-[11px] text-emerald-300 leading-relaxed">
                <strong>Số liệu đối chiếu:</strong> {src.key_metrics}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal Cập Nhật Giá Đất & Tăng Giảm Theo Khu Vực */}
      {isEditModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-[#0D121F] border border-amber-500/40 rounded-2xl w-full max-w-2xl p-6 shadow-2xl relative max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-5">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-amber-500/15 border border-amber-500/30 rounded-xl text-amber-400">
                  <Edit3 size={22} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Cập Nhật Giá Đất & Biến Động Khu Vực</h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Số liệu sau khi lưu sẽ tự động cập nhật toàn bộ 4 biểu đồ, phân tích Tăng/Giảm và file Excel
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsEditModalOpen(false)}
                className="p-1.5 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveDistrictUpdate} className="space-y-4 text-xs">
              {/* Chọn Quận Huyện & Loại Hình */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-amber-400 uppercase tracking-wider mb-1.5">
                    1. Chọn Khu Vực / Quận Huyện
                  </label>
                  <select
                    value={editDistrictId}
                    onChange={(e) => {
                      const nextId = e.target.value;
                      setEditDistrictId(nextId);
                      populateFormFromDistrict(nextId, editPropertyType);
                    }}
                    className="w-full bg-[#131B2E] text-white font-semibold px-3.5 py-2.5 rounded-xl border border-white/15 focus:border-amber-500 focus:outline-none"
                  >
                    {data.districts.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.district} ({d.region})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-amber-400 uppercase tracking-wider mb-1.5">
                    2. Chọn Loại Hình BĐS
                  </label>
                  <select
                    value={editPropertyType}
                    onChange={(e) => {
                      const nextType = e.target.value as PropertyTypeKey;
                      setEditPropertyType(nextType);
                      populateFormFromDistrict(editDistrictId, nextType);
                    }}
                    className="w-full bg-[#131B2E] text-white font-semibold px-3.5 py-2.5 rounded-xl border border-white/15 focus:border-amber-500 focus:outline-none"
                  >
                    <option value="tho_cu">Đất Thổ Cư & Đất Nền</option>
                    <option value="nong_nghiep">Đất Nông Nghiệp & Vườn</option>
                    <option value="chung_cu">Căn Hộ Chung Cư (Sơ cấp & Thứ cấp)</option>
                  </select>
                </div>
              </div>

              {editPropertyType === 'chung_cu' ? (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div>
                      <label className="block font-bold text-slate-300 mb-1.5">Giá Sơ Cấp CĐT (triệu/m²)</label>
                      <input
                        type="number"
                        step="0.1"
                        required
                        value={formValues.primary_price}
                        onChange={(e) => setFormValues({ ...formValues, primary_price: e.target.value })}
                        className="w-full bg-[#131B2E] text-white font-mono px-3.5 py-2 rounded-xl border border-white/15 focus:border-amber-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-300 mb-1.5">Giá Thứ Cấp Chuyển Nhượng (triệu/m²)</label>
                      <input
                        type="number"
                        step="0.1"
                        required
                        value={formValues.secondary_price}
                        onChange={(e) => setFormValues({ ...formValues, secondary_price: e.target.value })}
                        className="w-full bg-[#131B2E] text-white font-mono px-3.5 py-2 rounded-xl border border-white/15 focus:border-amber-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold text-emerald-400 mb-1.5">% Tăng/Giảm Sơ Cấp (VD: 5.2 hoặc -2.0)</label>
                      <input
                        type="number"
                        step="0.1"
                        required
                        value={formValues.primary_change_pct}
                        onChange={(e) => setFormValues({ ...formValues, primary_change_pct: e.target.value })}
                        className="w-full bg-[#131B2E] text-white font-mono px-3.5 py-2 rounded-xl border border-white/15 focus:border-amber-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-rose-400 mb-1.5">% Tăng/Giảm Thứ Cấp (VD: -3.5 hoặc 1.5)</label>
                      <input
                        type="number"
                        step="0.1"
                        required
                        value={formValues.secondary_change_pct}
                        onChange={(e) => setFormValues({ ...formValues, secondary_change_pct: e.target.value })}
                        className="w-full bg-[#131B2E] text-white font-mono px-3.5 py-2 rounded-xl border border-white/15 focus:border-amber-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-300 mb-1.5">Biên độ giá chung cư</label>
                    <input
                      type="text"
                      value={formValues.price_range}
                      onChange={(e) => setFormValues({ ...formValues, price_range: e.target.value })}
                      className="w-full bg-[#131B2E] text-white px-3.5 py-2 rounded-xl border border-white/15 focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                </>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                    <div>
                      <label className="block font-bold text-slate-300 mb-1.5">Giá thấp nhất (tr/m²)</label>
                      <input
                        type="number"
                        step="0.1"
                        required
                        value={formValues.market_price_min}
                        onChange={(e) => setFormValues({ ...formValues, market_price_min: e.target.value })}
                        className="w-full bg-[#131B2E] text-white font-mono px-3.5 py-2 rounded-xl border border-white/15 focus:border-amber-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-amber-400 mb-1.5">Giá trung bình (tr/m²)</label>
                      <input
                        type="number"
                        step="0.1"
                        required
                        value={formValues.avg_price}
                        onChange={(e) => setFormValues({ ...formValues, avg_price: e.target.value })}
                        className="w-full bg-[#131B2E] text-amber-300 font-bold font-mono px-3.5 py-2 rounded-xl border border-amber-500/30 focus:border-amber-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-300 mb-1.5">Giá cao nhất (tr/m²)</label>
                      <input
                        type="number"
                        step="0.1"
                        required
                        value={formValues.market_price_max}
                        onChange={(e) => setFormValues({ ...formValues, market_price_max: e.target.value })}
                        className="w-full bg-[#131B2E] text-white font-mono px-3.5 py-2 rounded-xl border border-white/15 focus:border-amber-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label className="font-bold text-slate-300">% Tăng / Giảm Giá Khu Vực</label>
                        <span className={`font-bold px-2 py-0.5 rounded text-[10px] ${
                          parseFloat(formValues.change_pct) > 0
                            ? 'bg-emerald-500/20 text-emerald-400'
                            : parseFloat(formValues.change_pct) < 0
                            ? 'bg-rose-500/20 text-rose-400'
                            : 'bg-slate-700 text-slate-300'
                        }`}>
                          {parseFloat(formValues.change_pct) > 0 ? 'ĐANG TĂNG' : parseFloat(formValues.change_pct) < 0 ? 'ĐANG GIẢM' : 'ĐI NGANG'}
                        </span>
                      </div>
                      <input
                        type="number"
                        step="0.1"
                        required
                        value={formValues.change_pct}
                        onChange={(e) => setFormValues({ ...formValues, change_pct: e.target.value })}
                        className="w-full bg-[#131B2E] text-white font-bold font-mono px-3.5 py-2 rounded-xl border border-white/15 focus:border-amber-500 focus:outline-none"
                      />
                      <div className="flex items-center gap-1.5 mt-2">
                        <span className="text-[11px] text-slate-400">Điều chỉnh nhanh:</span>
                        {[5, 2, -2, -5].map((delta) => (
                          <button
                            key={delta}
                            type="button"
                            onClick={() => {
                              const cur = parseFloat(formValues.change_pct) || 0;
                              const nextPct = Number((cur + delta).toFixed(1));
                              const curAvg = parseFloat(formValues.avg_price) || 0;
                              const nextAvg = curAvg > 0 ? Number((curAvg * (1 + delta / 100)).toFixed(1)) : curAvg;
                              setFormValues({
                                ...formValues,
                                change_pct: String(nextPct),
                                avg_price: String(nextAvg),
                              });
                            }}
                            className={`px-2 py-0.5 rounded text-[11px] font-bold border cursor-pointer ${
                              delta > 0
                                ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/30'
                                : 'bg-rose-500/15 text-rose-400 border-rose-500/30 hover:bg-rose-500/30'
                            }`}
                          >
                            {delta > 0 ? `+${delta}%` : `${delta}%`}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block font-bold text-slate-300 mb-1.5">Bảng giá Nhà nước (NQ 87/2026)</label>
                      <input
                        type="text"
                        value={formValues.state_price_2026}
                        onChange={(e) => setFormValues({ ...formValues, state_price_2026: e.target.value })}
                        className="w-full bg-[#131B2E] text-white px-3.5 py-2 rounded-xl border border-white/15 focus:border-amber-500 focus:outline-none"
                      />
                    </div>
                  </div>
                </>
              )}

              <div>
                <label className="block font-bold text-slate-300 mb-1.5">Nhận định & Nguyên nhân biến động</label>
                <textarea
                  rows={3}
                  required
                  value={formValues.analysis}
                  onChange={(e) => setFormValues({ ...formValues, analysis: e.target.value })}
                  className="w-full bg-[#131B2E] text-white px-3.5 py-2 rounded-xl border border-white/15 focus:border-amber-500 focus:outline-none leading-relaxed"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={handleResetDefaults}
                  disabled={savingUpdate}
                  className="px-3 py-2 bg-white/5 hover:bg-rose-500/20 text-slate-300 hover:text-rose-300 font-semibold rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <RotateCcw size={13} />
                  <span>Khôi phục số liệu gốc</span>
                </button>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setIsEditModalOpen(false)}
                    className="px-4 py-2 bg-white/5 hover:bg-white/10 text-slate-300 font-bold rounded-xl cursor-pointer"
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    disabled={savingUpdate}
                    className="px-5 py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-extrabold rounded-xl flex items-center gap-2 shadow-gold-sm cursor-pointer disabled:opacity-50"
                  >
                    <Save size={14} />
                    <span>{savingUpdate ? 'Đang lưu...' : 'Lưu & Cập Nhật Biểu Đồ'}</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default HcmcMarketPage;
