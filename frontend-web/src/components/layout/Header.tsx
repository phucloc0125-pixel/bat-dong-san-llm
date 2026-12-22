import React, { useState } from 'react';
import { LogOut, Bell, Phone, Sparkles, Image as ImageIcon, Camera } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useThemeSettings } from '../../contexts/ThemeSettingsContext';
import { NotificationDropdown } from './NotificationDropdown';

export const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const {
    unreadCount,
    isNotificationOpen,
    setIsNotificationOpen,
    setIsSettingsOpen,
    setIsProfileOpen,
  } = useThemeSettings();

  return (
    <header className="h-14 bg-[#0D121F]/90 backdrop-blur-md border-b border-white/10 px-6 flex items-center justify-between sticky top-0 z-30">
      {/* Left: system info */}
      <div className="flex items-center gap-3">
        <span className="text-[11px] font-bold px-2.5 py-1 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/20 uppercase tracking-wider">
          v2.4 Enterprise
        </span>
        <span className="text-[11px] text-slate-400 hidden sm:inline">
          Dữ liệu thị trường · Cập nhật thời gian thực
        </span>
      </div>

      {/* Right: actions */}
      <div className="flex items-center gap-2 relative">
        {/* Hotline badge */}
        <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/20 mr-1">
          <Phone size={12} className="text-amber-400" />
          <span className="text-[11px] font-bold text-amber-400">Hotline: 0901 234 567</span>
        </div>

        {/* Change Wallpaper / Logo Button */}
        <button
          onClick={() => setIsSettingsOpen(true)}
          title="Tùy chỉnh hình nền & Logo thương hiệu"
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#111827] hover:bg-amber-500/15 text-slate-300 hover:text-amber-300 border border-white/10 hover:border-amber-500/30 text-xs font-semibold transition-all cursor-pointer mr-1"
        >
          <ImageIcon size={14} className="text-amber-400" />
          <span className="hidden lg:inline text-[11px]">Đổi hình nền & Logo</span>
        </button>

        {/* Notification Bell */}
        <div className="relative">
          <button
            onClick={() => setIsNotificationOpen(!isNotificationOpen)}
            title="Xem thông báo hệ thống"
            className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all cursor-pointer relative ${
              isNotificationOpen
                ? 'bg-amber-500 text-white shadow-gold-sm'
                : 'text-slate-300 hover:text-amber-300 hover:bg-amber-500/15 bg-[#111827] border border-white/10'
            }`}
          >
            <Bell size={15} />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-amber-500 text-slate-950 font-black text-[9px] rounded-full flex items-center justify-center border-2 border-[#0D121F] animate-pulse">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Dropdown Menu */}
          <NotificationDropdown />
        </div>

        <div className="h-5 w-px bg-white/10 mx-1" />

        {/* User info & Avatar button */}
        <button
          type="button"
          onClick={() => setIsProfileOpen(true)}
          title="Nhấp để đổi ảnh đại diện & quản lý tài khoản"
          className="flex items-center gap-2.5 p-1 -mr-1 rounded-xl hover:bg-white/5 transition-all cursor-pointer group text-left shrink-0"
        >
          <div className="relative shrink-0 w-8 h-8">
            {user?.avatar ? (
              <img
                src={user.avatar}
                alt={user.full_name}
                className="w-8 h-8 rounded-full object-cover border-2 border-amber-500/60 shadow-gold-sm group-hover:scale-105 transition-transform"
              />
            ) : (
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-500 to-amber-700 text-white flex items-center justify-center font-bold text-xs shadow-gold-sm group-hover:scale-105 transition-transform">
                {user?.full_name ? user.full_name.charAt(0).toUpperCase() : 'U'}
              </div>
            )}
            <span className="absolute -bottom-0.5 -right-0.5 p-0.5 rounded-full bg-[#111827] text-amber-400 border border-white/20 group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors">
              <Camera size={9} />
            </span>
          </div>

          <div className="text-left hidden md:block">
            <div className="text-xs font-bold text-white leading-tight flex items-center gap-1.5 group-hover:text-amber-300 transition-colors">
              {user?.full_name}
              {user?.role === 'ADMIN' ? (
                <span className="text-[9px] bg-amber-500/20 text-amber-400 px-1.5 py-0.5 rounded font-bold border border-amber-500/30 uppercase">
                  Admin
                </span>
              ) : (
                <span className="text-[9px] bg-blue-500/20 text-blue-400 px-1.5 py-0.5 rounded font-bold border border-blue-500/30 uppercase">
                  Khách Hàng
                </span>
              )}
            </div>
            <div className="text-[10px] text-slate-400 mt-0.5 truncate max-w-[150px]">{user?.email}</div>
          </div>
        </button>

        {/* Logout */}
        <button
          onClick={logout}
          className="ml-1 p-1.5 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-all cursor-pointer"
          title="Đăng xuất"
        >
          <LogOut size={15} />
        </button>
      </div>
    </header>
  );
};
