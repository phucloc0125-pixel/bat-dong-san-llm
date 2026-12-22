import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, Mail, ArrowRight, Zap, ServerOff, CheckCircle, Building2, Phone, ShieldCheck } from 'lucide-react';
import { authApi } from '../api/authApi';
import { useAuth } from '../contexts/AuthContext';

export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('phucloc@realestate.ai');
  const [password, setPassword] = useState('123456');
  const [error, setError] = useState('');
  const [isServerDown, setIsServerDown] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const executeLogin = async (loginEmail: string, loginPass: string) => {
    setError('');
    setIsServerDown(false);
    setLoading(true);
    try {
      const res = await authApi.login(loginEmail.trim(), loginPass);
      login(res.access_token, res.user);
      navigate('/');
    } catch (err: any) {
      if (!err.response) {
        setIsServerDown(true);
        setError('Không thể kết nối máy chủ (Port 8000). Bấm nút bên dưới để vào thẳng hệ thống!');
      } else {
        setError(err.response?.data?.detail || 'Thông tin đăng nhập không chính xác.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleFillDemoAndLogin = async (demoEmail: string, demoPass: string) => {
    setEmail(demoEmail);
    setPassword(demoPass);
    await executeLogin(demoEmail, demoPass);
  };

  const handleDirectDemoLogin = () => {
    const demoUser = {
      id: 1,
      email: 'phucloc@realestate.ai',
      full_name: 'Lê Hoàng Phúc Lộc',
      company_name: 'Tập Đoàn BĐS Phúc Lộc',
      role: 'ADMIN' as const,
      is_active: true,
      created_at: new Date().toISOString()
    };
    login('demo_admin_jwt_token', demoUser);
    navigate('/');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await executeLogin(email, password);
  };

  return (
    <div className="min-h-screen bg-[#070A12] flex relative overflow-hidden text-slate-100">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-pattern opacity-100 pointer-events-none" />
      
      {/* Left hero panel (Desktop) */}
      <div className="hidden lg:flex flex-col justify-between flex-1 p-12 relative border-r border-white/10">
        <div className="absolute inset-0 bg-gradient-to-br from-[#070A12] via-[#0D121F] to-[#111827] opacity-90" />
        
        {/* Logo */}
        <div className="relative flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center shadow-gold">
            <Building2 size={24} className="text-white" />
          </div>
          <div>
            <div className="text-xl font-bold text-white tracking-tight">Bất Động Sản LLM</div>
            <div className="text-[11px] text-amber-400 uppercase tracking-widest font-bold">AI Analytics Platform</div>
          </div>
        </div>

        {/* Hero content */}
        <div className="relative space-y-6 max-w-lg">
          <div className="gold-line" />
          <h1 className="text-4xl font-black text-white leading-tight tracking-tight">
            Hệ Thống Phân Tích<br />
            <span className="text-gold-gradient">Thị Trường BĐS</span><br />
            Thông Minh
          </h1>
          <p className="text-slate-300 text-sm leading-relaxed">
            Nền tảng AI giám sát dư luận, phân tích rủi ro và tự động hóa 
            kênh chăm sóc khách hàng đa kênh cho doanh nghiệp bất động sản.
          </p>
          
          {/* Feature list */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            {[
              '🤖 AI phân tích sắc thái 24/7',
              '📊 Báo cáo xu hướng thị trường',
              '💬 Chatbot Zalo & Facebook',
              '🚨 Radar cảnh báo khủng hoảng',
              '📱 Telegram Bot tự động',
              '🏆 Điều phối 5 phòng ban',
            ].map((f) => (
              <div key={f} className="flex items-center gap-2 text-xs text-slate-300 font-medium">
                <span>{f}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom hotline */}
        <div className="relative flex items-center gap-3 p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 max-w-md">
          <Phone size={20} className="text-amber-400 shrink-0" />
          <div>
            <div className="text-[11px] text-slate-400">Hotline hỗ trợ doanh nghiệp</div>
            <div className="text-base font-black text-amber-400">0901 234 567</div>
          </div>
        </div>
      </div>

      {/* Right login panel */}
      <div className="w-full lg:w-[460px] flex flex-col justify-center p-6 sm:p-10 relative">
        <div className="lg:hidden flex items-center gap-2 mb-6">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center">
            <Building2 size={18} className="text-white" />
          </div>
          <div className="font-bold text-white text-base">Bất Động Sản LLM</div>
        </div>

        {/* Form Container Card */}
        <div className="bg-[#111827] border border-white/10 rounded-2xl p-7 shadow-dark">
          <div>
            <h2 className="text-2xl font-black text-white tracking-tight">Đăng nhập</h2>
            <p className="text-xs text-slate-400 mt-1">Truy cập hệ thống quản lý BĐS thông minh</p>
            <div className="mt-2.5 gold-line" />
          </div>

          {/* Error */}
          {error && (
            <div className={`mt-5 p-3.5 rounded-xl text-xs font-medium leading-relaxed border ${
              isServerDown 
                ? 'bg-amber-500/10 border-amber-500/30 text-amber-300' 
                : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
            }`}>
              <div className="flex items-start gap-2">
                {isServerDown && <ServerOff size={15} className="text-amber-400 shrink-0 mt-0.5" />}
                <div>{error}</div>
              </div>
              {isServerDown && (
                <button
                  type="button"
                  onClick={handleDirectDemoLogin}
                  className="mt-3 w-full py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-white font-bold rounded-lg text-xs transition-all shadow-gold-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Zap size={14} className="fill-current" />
                  Đăng nhập Chế Độ Trình Chiếu
                </button>
              )}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-2">
                Email doanh nghiệp
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                  <Mail size={15} />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.vn"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-lg bg-[#070A12] border border-white/15 text-white placeholder-slate-500 text-xs font-medium focus:outline-none focus:border-amber-500 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-2">
                Mật khẩu
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                  <Lock size={15} />
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-lg bg-[#070A12] border border-white/15 text-white placeholder-slate-500 text-xs font-medium focus:outline-none focus:border-amber-500 transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-white font-bold rounded-xl text-xs transition-all shadow-gold flex items-center justify-center gap-2 disabled:opacity-50 mt-2 cursor-pointer"
            >
              <span>{loading ? 'Đang xác thực...' : 'Đăng nhập hệ thống'}</span>
              {!loading && <ArrowRight size={15} />}
            </button>
          </form>

          <div className="mt-4 flex items-center justify-between text-xs">
            <span className="text-slate-400">Chưa có tài khoản?</span>
            <Link to="/register" className="font-bold text-amber-400 hover:text-amber-300 transition-colors">
              Đăng ký doanh nghiệp →
            </Link>
          </div>
        </div>

        {/* Demo logins */}
        <div className="mt-4 p-4 rounded-xl bg-[#111827] border border-white/10">
          <div className="text-[11px] font-bold text-amber-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
            <Zap size={12} className="text-amber-400" />
            Tài khoản thử nghiệm (1 click)
          </div>
          <div className="space-y-2">
            <button
              type="button"
              disabled={loading}
              onClick={() => handleFillDemoAndLogin('phucloc@realestate.ai', '123456')}
              className="w-full px-3 py-2 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 text-xs font-mono transition-all border border-amber-500/20 cursor-pointer text-left flex items-center gap-2"
            >
              <span className="w-2 h-2 rounded-full bg-amber-400 shrink-0" />
              <span><strong>Admin:</strong> phucloc@realestate.ai</span>
            </button>
            <button
              type="button"
              disabled={loading}
              onClick={() => handleFillDemoAndLogin('admin@realestate.ai', '123456')}
              className="w-full px-3 py-2 rounded-lg bg-[#070A12] hover:bg-white/5 text-slate-300 text-xs font-mono transition-all border border-white/10 cursor-pointer text-left flex items-center gap-2"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
              <span><strong>Quản trị:</strong> admin@realestate.ai</span>
            </button>
          </div>

          <div className="mt-2.5 pt-2.5 border-t border-white/10">
            <button
              type="button"
              onClick={handleDirectDemoLogin}
              className="w-full text-center text-[11px] text-amber-400 hover:text-amber-300 font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
            >
              <CheckCircle size={12} />
              Vào thẳng Dashboard (không cần backend)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
