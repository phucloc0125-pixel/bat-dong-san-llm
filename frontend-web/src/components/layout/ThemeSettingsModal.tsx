import React, { useState } from 'react';
import { 
  X, 
  Image as ImageIcon, 
  Upload, 
  Sliders, 
  Check, 
  RotateCcw, 
  Sparkles,
  Building2,
  Trash2
} from 'lucide-react';
import { useThemeSettings, PRESET_WALLPAPERS } from '../../contexts/ThemeSettingsContext';

export const ThemeSettingsModal: React.FC = () => {
  const {
    bgImage,
    setBgImage,
    bgOpacity,
    setBgOpacity,
    logoImage,
    setLogoImage,
    isSettingsOpen,
    setIsSettingsOpen,
  } = useThemeSettings();

  const [customUrl, setCustomUrl] = useState('');
  const [logoUrl, setLogoUrl] = useState('');
  const [activeTab, setActiveTab] = useState<'wallpaper' | 'logo'>('wallpaper');

  if (!isSettingsOpen) return null;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, target: 'bg' | 'logo') => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      alert('Vui lòng chọn ảnh dung lượng dưới 5MB để đảm bảo tốc độ tải trang.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      if (target === 'bg') {
        setBgImage(result);
      } else {
        setLogoImage(result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleApplyCustomUrl = () => {
    if (!customUrl.trim()) return;
    setBgImage(customUrl.trim());
    setCustomUrl('');
  };

  const handleApplyLogoUrl = () => {
    if (!logoUrl.trim()) return;
    setLogoImage(logoUrl.trim());
    setLogoUrl('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-2xl bg-[#0D121F] border border-amber-500/30 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-5 border-b border-white/10 flex items-center justify-between bg-[#111827]">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 shadow-gold-sm">
              <Sparkles size={18} />
            </div>
            <div>
              <h2 className="text-sm font-bold text-white uppercase tracking-wider">
                Tùy Chỉnh Hình Nền & Logo BĐS
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Cá nhân hóa giao diện theo phong cách kiến trúc thương hiệu
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsSettingsOpen(false)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Tab Selector */}
        <div className="flex border-b border-white/10 bg-[#070A12] px-5">
          <button
            onClick={() => setActiveTab('wallpaper')}
            className={`py-3 px-4 text-xs font-bold border-b-2 flex items-center gap-2 transition-all cursor-pointer ${
              activeTab === 'wallpaper'
                ? 'border-amber-500 text-amber-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <ImageIcon size={15} />
            <span>Hình Nền Ảnh BĐS</span>
          </button>
          <button
            onClick={() => setActiveTab('logo')}
            className={`py-3 px-4 text-xs font-bold border-b-2 flex items-center gap-2 transition-all cursor-pointer ${
              activeTab === 'logo'
                ? 'border-amber-500 text-amber-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Building2 size={15} />
            <span>Logo Thương Hiệu</span>
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {activeTab === 'wallpaper' ? (
            <>
              {/* Presets */}
              <div>
                <label className="block text-xs font-bold text-amber-400 uppercase tracking-wider mb-3">
                  1. Chọn từ thư viện ảnh BĐS cao cấp tuyển chọn:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {PRESET_WALLPAPERS.map((wp) => {
                    const isSelected = bgImage === wp.url;
                    return (
                      <div
                        key={wp.id}
                        onClick={() => setBgImage(wp.url)}
                        className={`relative rounded-xl overflow-hidden border p-3.5 cursor-pointer transition-all flex flex-col justify-between h-28 group ${
                          isSelected
                            ? 'border-amber-500 ring-2 ring-amber-500/30 shadow-gold'
                            : 'border-white/10 hover:border-white/20'
                        }`}
                        style={{
                          backgroundImage: wp.url ? `linear-gradient(rgba(10, 14, 26, 0.75), rgba(10, 14, 26, 0.85)), url(${wp.url})` : undefined,
                          backgroundColor: wp.url ? undefined : '#070A12',
                          backgroundSize: 'cover',
                          backgroundPosition: 'center',
                        }}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-xs text-white group-hover:text-amber-300 transition-colors">
                            {wp.name}
                          </span>
                          {isSelected && (
                            <span className="p-1 rounded-full bg-amber-500 text-white shadow-xs">
                              <Check size={12} strokeWidth={3} />
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-300 line-clamp-1">{wp.desc}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Upload or Link */}
              <div className="pt-2 border-t border-white/10 space-y-3">
                <label className="block text-xs font-bold text-amber-400 uppercase tracking-wider">
                  2. Hoặc tải ảnh nền riêng từ máy tính:
                </label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <label className="flex-1 py-3 px-4 rounded-xl border border-dashed border-white/20 hover:border-amber-500 bg-[#070A12] text-center cursor-pointer transition-all group flex items-center justify-center gap-2">
                    <Upload size={16} className="text-amber-400 group-hover:scale-110 transition-transform" />
                    <span className="text-xs font-semibold text-slate-200 group-hover:text-white">
                      Tải file ảnh (JPG, PNG) từ máy tính
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileUpload(e, 'bg')}
                      className="hidden"
                    />
                  </label>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="text"
                    value={customUrl}
                    onChange={(e) => setCustomUrl(e.target.value)}
                    placeholder="Dán đường link ảnh trực tuyến (https://...)"
                    className="flex-1 px-3.5 py-2 rounded-xl bg-[#070A12] border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                  />
                  <button
                    onClick={handleApplyCustomUrl}
                    disabled={!customUrl.trim()}
                    className="px-4 py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 disabled:opacity-40 text-white font-bold rounded-xl text-xs transition-all cursor-pointer shrink-0"
                  >
                    Áp dụng link
                  </button>
                </div>
              </div>

              {/* Opacity slider */}
              <div className="pt-2 border-t border-white/10 space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Sliders size={13} />
                    <span>3. Độ tối / Làm mờ nền (Overlay Opacity):</span>
                  </label>
                  <span className="text-xs font-bold text-white bg-amber-500/20 px-2 py-0.5 rounded border border-amber-500/30">
                    {bgOpacity}%
                  </span>
                </div>
                <input
                  type="range"
                  min="30"
                  max="95"
                  step="5"
                  value={bgOpacity}
                  onChange={(e) => setBgOpacity(Number(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer h-2 bg-[#070A12] rounded-lg"
                />
                <p className="text-[11px] text-slate-400">
                  Kéo sang phải để tăng độ tối nền, giúp chữ và số liệu báo cáo luôn hiển thị rõ nét nhất.
                </p>
              </div>
            </>
          ) : (
            /* Logo Customization */
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-bold text-amber-400 uppercase tracking-wider mb-2">
                  Logo hiện tại của hệ thống:
                </label>
                <div className="p-4 rounded-xl bg-[#070A12] border border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {logoImage ? (
                      <img
                        src={logoImage}
                        alt="Custom Logo"
                        className="w-12 h-12 rounded-xl object-contain bg-white/5 p-1 border border-amber-500/30"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center shadow-gold">
                        <Building2 size={24} className="text-white" />
                      </div>
                    )}
                    <div>
                      <div className="font-bold text-white text-sm">Bất Động Sản LLM</div>
                      <div className="text-[10px] text-amber-400 font-semibold uppercase tracking-wider mt-0.5">
                        {logoImage ? 'Ảnh logo tùy chỉnh' : 'Logo biểu tượng mặc định'}
                      </div>
                    </div>
                  </div>

                  {logoImage && (
                    <button
                      onClick={() => setLogoImage(null)}
                      className="px-3 py-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Trash2 size={13} />
                      <span>Xóa logo ảnh</span>
                    </button>
                  )}
                </div>
              </div>

              <div className="space-y-3">
                <label className="block text-xs font-bold text-amber-400 uppercase tracking-wider">
                  Tải file ảnh logo mới từ máy tính:
                </label>
                <label className="py-4 px-4 rounded-xl border border-dashed border-white/20 hover:border-amber-500 bg-[#070A12] text-center cursor-pointer transition-all group flex flex-col items-center justify-center gap-1.5">
                  <Upload size={20} className="text-amber-400 group-hover:scale-110 transition-transform" />
                  <span className="text-xs font-semibold text-slate-200 group-hover:text-white">
                    Nhấp để chọn ảnh logo (PNG nền trong suốt, JPG, SVG)
                  </span>
                  <span className="text-[10px] text-slate-500">Khuyến nghị: Tỷ lệ 1:1 hoặc chữ nhật ngang dưới 2MB</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileUpload(e, 'logo')}
                    className="hidden"
                  />
                </label>

                <div className="flex items-center gap-2 pt-2">
                  <input
                    type="text"
                    value={logoUrl}
                    onChange={(e) => setLogoUrl(e.target.value)}
                    placeholder="Hoặc dán URL logo trực tuyến (https://...)"
                    className="flex-1 px-3.5 py-2 rounded-xl bg-[#070A12] border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                  />
                  <button
                    onClick={handleApplyLogoUrl}
                    disabled={!logoUrl.trim()}
                    className="px-4 py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 disabled:opacity-40 text-white font-bold rounded-xl text-xs transition-all cursor-pointer shrink-0"
                  >
                    Gắn Logo
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#111827] border-t border-white/10 flex items-center justify-between">
          <button
            onClick={() => {
              setBgImage(PRESET_WALLPAPERS[0].url);
              setBgOpacity(85);
              setLogoImage(null);
            }}
            className="text-xs text-slate-400 hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <RotateCcw size={13} />
            <span>Khôi phục mặc định</span>
          </button>

          <button
            onClick={() => setIsSettingsOpen(false)}
            className="px-5 py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-white font-bold rounded-xl text-xs transition-all shadow-gold-sm cursor-pointer"
          >
            Hoàn tất & Lưu
          </button>
        </div>
      </div>
    </div>
  );
};
