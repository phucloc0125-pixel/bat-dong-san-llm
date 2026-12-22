import React, { createContext, useContext, useState, useEffect } from 'react';

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  type: 'telegram' | 'facebook' | 'zalo' | 'crisis' | 'ai' | 'report';
  read: boolean;
  link?: string;
}

export const PRESET_WALLPAPERS = [
  {
    id: 'twilight_towers',
    name: 'Đại đô thị Vinhomes đêm',
    url: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1920&q=80',
    desc: 'Cao ốc căn hộ hiện đại lung linh về đêm',
  },
  {
    id: 'luxury_villa',
    name: 'Biệt thự The Global City',
    url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80',
    desc: 'Kiến trúc biệt thự nghỉ dưỡng sang trọng',
  },
  {
    id: 'danang_oceanfront',
    name: 'BĐS biển Đà Nẵng Luxury',
    url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1920&q=80',
    desc: 'Phong cách nghỉ dưỡng ven biển đẳng cấp',
  },
  {
    id: 'golden_metropolis',
    name: 'Tháp kính ánh hoàng hôn',
    url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=80',
    desc: 'Tòa nhà văn phòng tài chính vàng óng',
  },
  {
    id: 'minimalist_dark',
    name: 'Nền tối nguyên bản Minimalist',
    url: '',
    desc: 'Nền đen sâu huyền bí sang trọng chuẩn công nghệ',
  },
];

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Tin nhắn mới từ Telegram',
    message: 'Khách hàng Phúc Lộc Lê Hoàng hỏi bảng giá căn 2PN Masteri Centre Point qua bot @phucloc_bds_bot',
    time: '2 phút trước',
    type: 'telegram',
    read: false,
    link: '/zalo-assistant',
  },
  {
    id: 'notif-2',
    title: 'Cảnh báo rủi ro truyền thông',
    message: 'Dự án The Global City ghi nhận tỷ lệ thảo luận tiêu cực 38% trên diễn đàn Otofun',
    time: '18 phút trước',
    type: 'crisis',
    read: false,
    link: '/crisis',
  },
  {
    id: 'notif-3',
    title: 'AI tự động phân luồng Lead',
    message: 'Khách hàng có nhu cầu đặt cọc giữ chỗ 50 triệu đã được chuyển giao sang Phòng Kế Toán Giao Dịch',
    time: '45 phút trước',
    type: 'ai',
    read: false,
    link: '/zalo-assistant',
  },
  {
    id: 'notif-4',
    title: 'Tin nhắn Facebook Messenger',
    message: 'Khách hàng đăng ký tham quan nhà mẫu Vinhomes Grand Park cuối tuần này',
    time: '1 giờ trước',
    type: 'facebook',
    read: false,
    link: '/zalo-assistant',
  },
  {
    id: 'notif-5',
    title: 'Chiến dịch phân tích hoàn tất',
    message: 'Đã hoàn thành phân tích sắc thái thị trường cho dự án Vinhomes Grand Park (185 bài viết)',
    time: '3 giờ trước',
    type: 'report',
    read: true,
    link: '/history',
  },
];

interface ThemeSettingsContextType {
  bgImage: string;
  setBgImage: (url: string) => void;
  bgOpacity: number;
  setBgOpacity: (opacity: number) => void;
  logoImage: string | null;
  setLogoImage: (logo: string | null) => void;
  notifications: NotificationItem[];
  unreadCount: number;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  clearNotifications: () => void;
  isSettingsOpen: boolean;
  setIsSettingsOpen: (open: boolean) => void;
  isProfileOpen: boolean;
  setIsProfileOpen: (open: boolean) => void;
  isNotificationOpen: boolean;
  setIsNotificationOpen: (open: boolean) => void;
}

const ThemeSettingsContext = createContext<ThemeSettingsContextType | undefined>(undefined);

export const ThemeSettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [bgImage, setBgImageState] = useState<string>(() => {
    return localStorage.getItem('custom_bg') || PRESET_WALLPAPERS[0].url;
  });

  const [bgOpacity, setBgOpacityState] = useState<number>(() => {
    const saved = localStorage.getItem('bg_opacity');
    return saved !== null ? Number(saved) : 85;
  });

  const [logoImage, setLogoImageState] = useState<string | null>(() => {
    return localStorage.getItem('custom_logo');
  });

  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    const saved = localStorage.getItem('bds_notifications');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);

  const setBgImage = (url: string) => {
    setBgImageState(url);
    if (url) {
      localStorage.setItem('custom_bg', url);
    } else {
      localStorage.removeItem('custom_bg');
    }
  };

  const setBgOpacity = (opacity: number) => {
    setBgOpacityState(opacity);
    localStorage.setItem('bg_opacity', String(opacity));
  };

  const setLogoImage = (logo: string | null) => {
    setLogoImageState(logo);
    if (logo) {
      localStorage.setItem('custom_logo', logo);
    } else {
      localStorage.removeItem('custom_logo');
    }
  };

  const markAsRead = (id: string) => {
    setNotifications((prev) => {
      const updated = prev.map((n) => (n.id === id ? { ...n, read: true } : n));
      localStorage.setItem('bds_notifications', JSON.stringify(updated));
      return updated;
    });
  };

  const markAllAsRead = () => {
    setNotifications((prev) => {
      const updated = prev.map((n) => ({ ...n, read: true }));
      localStorage.setItem('bds_notifications', JSON.stringify(updated));
      return updated;
    });
  };

  const clearNotifications = () => {
    setNotifications([]);
    localStorage.setItem('bds_notifications', JSON.stringify([]));
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <ThemeSettingsContext.Provider
      value={{
        bgImage,
        setBgImage,
        bgOpacity,
        setBgOpacity,
        logoImage,
        setLogoImage,
        notifications,
        unreadCount,
        markAsRead,
        markAllAsRead,
        clearNotifications,
        isSettingsOpen,
        setIsSettingsOpen,
        isProfileOpen,
        setIsProfileOpen,
        isNotificationOpen,
        setIsNotificationOpen,
      }}
    >
      {children}
    </ThemeSettingsContext.Provider>
  );
};

export const useThemeSettings = () => {
  const context = useContext(ThemeSettingsContext);
  if (!context) {
    throw new Error('useThemeSettings must be used within ThemeSettingsProvider');
  }
  return context;
};
