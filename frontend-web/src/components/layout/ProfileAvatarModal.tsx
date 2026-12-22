import React, { useState, useRef } from 'react';
import { 
  X, 
  Camera, 
  Upload, 
  User as UserIcon, 
  Check, 
  Trash2, 
  Sparkles, 
  LogOut, 
  Building2, 
  Mail, 
  ShieldCheck 
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useThemeSettings } from '../../contexts/ThemeSettingsContext';

export const PRESET_AVATARS = [
  {
    id: 'male_exec',
    name: 'Chuyên viên BĐS Nam',
    url: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=256&q=80',
    desc: 'Vest doanh nhân BĐS cao cấp',
  },
  {
    id: 'female_exec',
    name: 'Chuyên viên BĐS Nữ',
    url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=256&q=80',
    desc: 'Chuyên gia tư vấn đầu tư tự tin',
  },
  {
    id: 'ceo_exec',
    name: 'Lãnh đạo điều hành',
    url: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=256&q=80',
    desc: 'Giám đốc phát triển dự án BĐS',
  },
  {
    id: 'advisor_exec',
    name: 'Chuyên gia môi giới',
    url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=256&q=80',
    desc: 'Chuyên viên chăm sóc khách hàng',
  },
];

export const ProfileAvatarModal: React.FC = () => {
  const { user, updateUserAvatar, logout } = useAuth();
  const { isProfileOpen, setIsProfileOpen } = useThemeSettings();
  const [avatarUrlInput, setAvatarUrlInput] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isProfileOpen) return null;

  const onClose = () => setIsProfileOpen(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 4 * 1024 * 1024) {
      alert('Vui lòng chọn ảnh đại diện có dung lượng dưới 4MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const base64 = reader.result as string;
      updateUserAvatar(base64);
    };
    reader.readAsDataURL(file);
  };

  const handleApplyUrl = () => {
    if (!avatarUrlInput.trim()) return;
    updateUserAvatar(avatarUrlInput.trim());
    setAvatarUrlInput('');
  };

  const handleRemoveAvatar = () => {
    updateUserAvatar(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-[#0D121F] border border-amber-500/30 rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-white/10 flex items-center justify-between bg-[#111827]">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <UserIcon size={16} />
            </div>
            <div>
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                Hồ Sơ & Ảnh Đại Diện Tài Khoản
              </h3>
              <p className="text-[10px] text-slate-400">BĐS Phúc Lộc Platform</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 overflow-y-auto max-h-[80vh]">
          {/* Avatar Preview Section */}
          <div className="flex flex-col items-center text-center">
            <div className="relative group">
              {user?.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.full_name}
                  className="w-24 h-24 rounded-full object-cover border-3 border-amber-500 shadow-gold"
                />
              ) : (
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-amber-500 via-amber-600 to-amber-800 text-white flex items-center justify-center font-black text-3xl shadow-gold border-2 border-amber-400/40">
                  {user?.full_name ? user.full_name.charAt(0).toUpperCase() : 'U'}
                </div>
              )}

              {/* Camera upload badge */}
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                title="Tải ảnh mới từ máy tính"
                className="absolute bottom-0 right-0 p-2 rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-lg cursor-pointer transition-all border-2 border-[#0D121F]"
              >
                <Camera size={14} strokeWidth={2.5} />
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
            </div>

            <h4 className="font-bold text-white text-base mt-3 flex items-center gap-1.5 justify-center">
              <span>{user?.full_name}</span>
              {user?.role === 'ADMIN' ? (
                <span className="text-[9px] bg-amber-500/20 text-amber-400 px-1.5 py-0.5 rounded font-bold border border-amber-500/30 uppercase">
                  Admin
                </span>
              ) : (
                <span className="text-[9px] bg-blue-500/20 text-blue-400 px-1.5 py-0.5 rounded font-bold border border-blue-500/30 uppercase">
                  Khách Hàng
                </span>
              )}
            </h4>
            <p className="text-xs text-slate-400">{user?.email}</p>
            <p className="text-[11px] text-amber-400 font-medium mt-0.5">
              {user?.company_name || 'Tập Đoàn BĐS Phúc Lộc'}
            </p>
          </div>

          {/* Preset Avatar Selection */}
          <div className="space-y-2.5 pt-3 border-t border-white/10">
            <label className="block text-xs font-bold text-amber-400 uppercase tracking-wider">
              Chọn ảnh đại diện chuyên viên BĐS mẫu:
            </label>
            <div className="grid grid-cols-4 gap-2.5">
              {PRESET_AVATARS.map((av) => {
                const isSelected = user?.avatar === av.url;
                return (
                  <button
                    key={av.id}
                    type="button"
                    onClick={() => updateUserAvatar(av.url)}
                    className={`relative rounded-xl overflow-hidden border p-1 cursor-pointer transition-all group aspect-square flex flex-col items-center justify-center ${
                      isSelected
                        ? 'border-amber-500 ring-2 ring-amber-500/40 shadow-gold-sm'
                        : 'border-white/10 hover:border-amber-500/50 bg-[#070A12]'
                    }`}
                    title={av.name}
                  >
                    <img
                      src={av.url}
                      alt={av.name}
                      className="w-full h-full rounded-lg object-cover group-hover:scale-105 transition-transform"
                    />
                    {isSelected && (
                      <span className="absolute top-1 right-1 p-0.5 rounded-full bg-amber-500 text-slate-950 shadow-xs">
                        <Check size={10} strokeWidth={3} />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Upload and URL Actions */}
          <div className="space-y-3 pt-3 border-t border-white/10">
            <label className="block text-xs font-bold text-amber-400 uppercase tracking-wider">
              Hoặc tải ảnh riêng / Dán link ảnh:
            </label>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="w-full py-2.5 px-3 rounded-xl border border-dashed border-white/20 hover:border-amber-500 bg-[#070A12] text-center cursor-pointer transition-all flex items-center justify-center gap-2 group text-xs font-semibold text-slate-200 hover:text-white"
            >
              <Upload size={14} className="text-amber-400 group-hover:scale-110 transition-transform" />
              <span>Tải file ảnh từ máy tính (JPG, PNG)</span>
            </button>

            <div className="flex items-center gap-2">
              <input
                type="text"
                value={avatarUrlInput}
                onChange={(e) => setAvatarUrlInput(e.target.value)}
                placeholder="Dán URL ảnh đại diện (https://...)"
                className="flex-1 px-3 py-2 rounded-xl bg-[#070A12] border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
              />
              <button
                type="button"
                onClick={handleApplyUrl}
                disabled={!avatarUrlInput.trim()}
                className="px-3.5 py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 disabled:opacity-40 text-white font-bold rounded-xl text-xs transition-all cursor-pointer shrink-0"
              >
                Gắn ảnh
              </button>
            </div>

            {user?.avatar && (
              <button
                type="button"
                onClick={handleRemoveAvatar}
                className="w-full py-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Trash2 size={13} />
                <span>Xóa ảnh đại diện (về chữ cái mặc định)</span>
              </button>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#111827] border-t border-white/10 flex items-center justify-between">
          <button
            type="button"
            onClick={logout}
            className="text-xs text-rose-400 hover:text-rose-300 flex items-center gap-1.5 font-semibold transition-colors cursor-pointer"
          >
            <LogOut size={14} />
            <span>Đăng xuất tài khoản</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-white font-bold rounded-xl text-xs transition-all shadow-gold-sm cursor-pointer"
          >
            Xong & Đóng
          </button>
        </div>
      </div>
    </div>
  );
};
