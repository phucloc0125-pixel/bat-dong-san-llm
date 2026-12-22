import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, Mail, User, Briefcase, ArrowRight, Building2 } from 'lucide-react';
import { authApi } from '../api/authApi';
import { useAuth } from '../contexts/AuthContext';

export const RegisterPage: React.FC = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    full_name: '',
    company_name: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await authApi.register(formData);
      login(res.access_token, res.user);
      navigate('/');
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Đăng ký không thành công');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark-900 flex flex-col justify-center items-center p-6 relative overflow-hidden select-none">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-pattern opacity-100" />

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-6">
          <div className="w-12 h-12 bg-gradient-to-br from-gold-500 to-gold-700 rounded-xl flex items-center justify-center text-white font-bold text-xl mx-auto shadow-gold mb-3">
            <Building2 size={24} className="text-white" />
          </div>
          <h1 className="text-xl font-bold text-white tracking-tight">Đăng Ký Tài Khoản Doanh Nghiệp</h1>
          <p className="text-xs text-slate-400 mt-1">Dành cho các chủ đầu tư, sàn phân phối và chuyên viên BĐS</p>
          <div className="mx-auto mt-2 gold-line" />
        </div>

        <div className="card-dark p-7 border border-gold-500/20 shadow-dark">
          {error && (
            <div className="mb-4 p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                Họ và tên
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                  <User size={15} />
                </div>
                <input
                  type="text"
                  required
                  value={formData.full_name}
                  onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                  placeholder="Lê Hoàng Phúc Lộc"
                  className="input-dark pl-10"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                Tên công ty / Sàn giao dịch
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                  <Briefcase size={15} />
                </div>
                <input
                  type="text"
                  value={formData.company_name}
                  onChange={(e) => setFormData({ ...formData, company_name: e.target.value })}
                  placeholder="Tập đoàn Bất Động Sản Phúc Lộc"
                  className="input-dark pl-10"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                Email công việc
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                  <Mail size={15} />
                </div>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="phucloc@congty.vn"
                  className="input-dark pl-10"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                Mật khẩu khởi tạo
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                  <Lock size={15} />
                </div>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  placeholder="Tối thiểu 6 ký tự"
                  className="input-dark pl-10"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-white font-bold rounded-xl text-xs transition-all shadow-gold flex items-center justify-center gap-1.5 mt-2 cursor-pointer"
            >
              <span>{loading ? 'Đang kích hoạt...' : 'Tạo tài khoản'}</span>
              <ArrowRight size={14} />
            </button>
          </form>

          <div className="mt-5 pt-4 border-t border-white/5 text-center text-xs text-slate-400">
            Đã có tài khoản?{' '}
            <Link to="/login" className="font-bold text-gold-400 hover:text-gold-300">
              Đăng nhập ngay
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
