import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { 
  BarChart2, 
  Search, 
  FileText, 
  Users, 
  TrendingUp, 
  Radio,
  MessageSquare,
  Home,
  Building2,
  Sparkles
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useThemeSettings } from '../../contexts/ThemeSettingsContext';

export const Sidebar: React.FC = () => {
  const { user } = useAuth();
  const { logoImage, setIsSettingsOpen } = useThemeSettings();

  const navLinks = [
    { to: '/', label: 'Tổng Quan Thị Trường', icon: <Home size={17} />, end: true },
    { to: '/hcmc-market', label: 'Giá Đất & BĐS TP.HCM', icon: <BarChart2 size={17} /> },
    { to: '/analysis/new', label: 'Chiến Dịch Phân Tích', icon: <Search size={17} /> },
    { to: '/compare', label: 'So Sánh Dự Án BĐS', icon: <TrendingUp size={17} /> },
    { to: '/crisis', label: 'Radar Khủng Hoảng', icon: <Radio size={17} /> },
    { to: '/zalo-assistant', label: 'Trợ Lý AI Đa Kênh', icon: <MessageSquare size={17} /> },
    { to: '/history', label: 'Kho Dữ Liệu Báo Cáo', icon: <FileText size={17} /> },
  ];

  if (user?.role === 'ADMIN') {
    navLinks.push({ to: '/admin', label: 'Quản Lý Tài Khoản', icon: <Users size={17} /> });
  }

  return (
    <aside className="w-64 bg-[#070A12]/95 backdrop-blur-md min-h-screen flex flex-col border-r border-white/10 shrink-0 select-none relative z-20">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-pattern opacity-100 pointer-events-none" />

      {/* Logo Link to Home */}
      <div className="relative h-16 px-5 border-b border-white/10 flex items-center justify-between">
        <Link
          to="/"
          title="Trang chủ Bất Động Sản LLM"
          className="flex items-center gap-3 group cursor-pointer"
        >
          {logoImage ? (
            <img
              src={logoImage}
              alt="Logo"
              className="w-9 h-9 rounded-lg object-contain bg-white/5 p-0.5 border border-amber-500/30 group-hover:border-amber-400 transition-all shadow-gold-sm"
            />
          ) : (
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center shadow-gold-sm shrink-0 group-hover:scale-105 transition-transform">
              <Building2 size={18} className="text-white" />
            </div>
          )}
          <div className="min-w-0">
            <div className="font-bold text-white text-sm tracking-tight leading-tight group-hover:text-amber-300 transition-colors">
              Bất Động Sản LLM
            </div>
            <div className="text-[10px] text-amber-400 font-medium tracking-widest uppercase mt-0.5">
              AI Analytics
            </div>
          </div>
        </Link>

        {/* Small theme edit trigger */}
        <button
          onClick={() => setIsSettingsOpen(true)}
          title="Đổi hình nền hoặc ảnh Logo"
          className="p-1 rounded text-slate-500 hover:text-amber-400 hover:bg-white/5 transition-colors cursor-pointer"
        >
          <Sparkles size={13} />
        </button>
      </div>

      {/* Nav */}
      <div className="relative px-3 py-5 flex-1 space-y-1">
        <div className="px-3 pb-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
          Phân Hệ Chính
        </div>

        {navLinks.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={(item as any).end}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-[13px] font-medium transition-all ${
                isActive ? 'nav-active' : 'nav-inactive'
              }`
            }
          >
            <span className="shrink-0">{item.icon}</span>
            <span className="truncate">{item.label}</span>
          </NavLink>
        ))}

        {/* Channel Status */}
        <div className="mt-6 pt-5 border-t border-white/10">
          <div className="px-3 pb-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
            Kênh Live
          </div>
          <div className="space-y-2 px-3">
            {[
              { name: 'Zalo OA Chatbot', color: 'bg-blue-400', status: '24/7 AI' },
              { name: 'Facebook Messenger', color: 'bg-indigo-400', status: 'Live' },
              { name: 'Telegram Bot', color: 'bg-sky-400', status: 'Live' },
            ].map((ch) => (
              <div key={ch.name} className="flex items-center justify-between py-1">
                <span className="flex items-center gap-2 text-[12px] text-slate-400">
                  <span className={`w-1.5 h-1.5 rounded-full ${ch.color} animate-pulse`} />
                  {ch.name}
                </span>
                <span className="text-[10px] text-amber-400 font-semibold">{ch.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer card */}
      <div className="relative m-3 p-3.5 rounded-xl bg-gradient-to-br from-amber-950/40 to-[#111827] border border-amber-500/20">
        <div className="flex items-center justify-between mb-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Đơn vị</span>
          <span className="flex items-center gap-1 text-[10px] text-emerald-400 font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Online
          </span>
        </div>
        <div className="font-semibold text-white text-xs truncate">
          {user?.company_name || 'Tập Đoàn BĐS Phúc Lộc'}
        </div>
        <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px]">
          <span className="text-slate-400">Hạn ngạch:</span>
          <span className="font-bold text-amber-400">Không giới hạn</span>
        </div>
      </div>
    </aside>
  );
};
