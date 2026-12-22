import React, { useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Bell, 
  CheckCheck, 
  MessageSquare, 
  AlertTriangle, 
  Bot, 
  Share2, 
  FileText, 
  Trash2, 
  ExternalLink,
  X
} from 'lucide-react';
import { useThemeSettings, NotificationItem } from '../../contexts/ThemeSettingsContext';

export const NotificationDropdown: React.FC = () => {
  const {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
    clearNotifications,
    isNotificationOpen,
    setIsNotificationOpen,
  } = useThemeSettings();

  const navigate = useNavigate();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsNotificationOpen(false);
      }
    };
    if (isNotificationOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isNotificationOpen, setIsNotificationOpen]);

  if (!isNotificationOpen) return null;

  const getIcon = (type: NotificationItem['type']) => {
    switch (type) {
      case 'telegram':
        return <span className="p-2 rounded-lg bg-sky-500/15 text-sky-400 border border-sky-500/20">✈️</span>;
      case 'facebook':
        return <span className="p-2 rounded-lg bg-blue-500/15 text-blue-400 border border-blue-500/20">🔵</span>;
      case 'crisis':
        return <AlertTriangle size={15} className="text-rose-400" />;
      case 'ai':
        return <Bot size={15} className="text-amber-400" />;
      case 'report':
        return <FileText size={15} className="text-emerald-400" />;
      default:
        return <Bell size={15} className="text-amber-400" />;
    }
  };

  const handleItemClick = (item: NotificationItem) => {
    markAsRead(item.id);
    setIsNotificationOpen(false);
    if (item.link) {
      navigate(item.link);
    }
  };

  return (
    <div
      ref={dropdownRef}
      className="absolute right-0 top-12 w-80 sm:w-96 bg-[#0D121F] border border-amber-500/30 rounded-2xl shadow-2xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200"
    >
      {/* Header */}
      <div className="p-4 border-b border-white/10 flex items-center justify-between bg-[#111827]">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Bell size={16} />
          </div>
          <div>
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">Thông Báo Hệ Thống</h3>
            <p className="text-[10px] text-slate-400">Thời gian thực · BĐS Phúc Lộc</p>
          </div>
        </div>

        {unreadCount > 0 ? (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-400 border border-amber-500/30">
            {unreadCount} mới
          </span>
        ) : (
          <span className="text-[10px] text-slate-400">Đã đọc hết</span>
        )}
      </div>

      {/* Action bar */}
      {notifications.length > 0 && (
        <div className="px-4 py-2 bg-[#070A12] border-b border-white/5 flex items-center justify-between text-[11px]">
          <button
            onClick={markAllAsRead}
            className="text-amber-400 hover:text-amber-300 font-semibold flex items-center gap-1 transition-colors cursor-pointer"
          >
            <CheckCheck size={13} />
            <span>Đánh dấu đã đọc</span>
          </button>
          <button
            onClick={clearNotifications}
            className="text-slate-500 hover:text-rose-400 flex items-center gap-1 transition-colors cursor-pointer"
          >
            <Trash2 size={12} />
            <span>Xóa tất cả</span>
          </button>
        </div>
      )}

      {/* List */}
      <div className="max-h-[380px] overflow-y-auto divide-y divide-white/5">
        {notifications.length === 0 ? (
          <div className="py-12 text-center text-slate-500 text-xs">
            <Bell size={24} className="mx-auto mb-2 opacity-40" />
            <p>Không có thông báo mới nào</p>
          </div>
        ) : (
          notifications.map((item) => (
            <div
              key={item.id}
              onClick={() => handleItemClick(item)}
              className={`p-3.5 flex items-start gap-3 hover:bg-white/[0.04] cursor-pointer transition-colors ${
                !item.read ? 'bg-amber-500/[0.03]' : ''
              }`}
            >
              <div className="shrink-0 mt-0.5">{getIcon(item.type)}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1 mb-1">
                  <span className={`text-xs truncate ${!item.read ? 'font-bold text-white' : 'font-medium text-slate-300'}`}>
                    {item.title}
                  </span>
                  {!item.read && (
                    <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0" />
                  )}
                </div>
                <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
                  {item.message}
                </p>
                <div className="flex items-center justify-between mt-1.5 pt-1 text-[10px] text-slate-500">
                  <span>{item.time}</span>
                  {item.link && (
                    <span className="text-amber-400 hover:text-amber-300 flex items-center gap-0.5 font-medium">
                      Xem chi tiết <ExternalLink size={10} />
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Footer */}
      <div className="p-2.5 bg-[#070A12] border-t border-white/5 text-center">
        <button
          onClick={() => setIsNotificationOpen(false)}
          className="text-xs text-slate-400 hover:text-white transition-colors cursor-pointer"
        >
          Đóng cửa sổ
        </button>
      </div>
    </div>
  );
};
