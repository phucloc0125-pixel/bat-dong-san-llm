import React, { useEffect, useState } from 'react';
import {
  Shield, Users, Building, Mail, CheckCircle, XCircle,
  Key, Eye, EyeOff, Copy, Check, Search, RefreshCw,
  Lock, KeyRound, Sparkles, UserCheck, ShieldAlert,
  UserCog, Briefcase, X, Award
} from 'lucide-react';
import { authApi } from '../api/authApi';
import { useAuth } from '../contexts/AuthContext';
import { User, UserRole } from '../types';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';

const ROLE_CONFIG: Record<
  UserRole,
  { label: string; desc: string; badgeClass: string; selectClass: string }
> = {
  ADMIN: {
    label: 'ADMIN (Quản trị viên)',
    desc: 'Toàn quyền quản trị tài khoản, phân quyền (Set Role), điều phối phòng ban & xem mọi dữ liệu.',
    badgeClass: 'bg-purple-500/20 text-purple-300 border-purple-500/40',
    selectClass: 'bg-purple-950/70 text-purple-200 border-purple-500/40',
  },
  MANAGER: {
    label: 'MANAGER (Trưởng phòng)',
    desc: 'Quản lý chiến dịch phân tích, điều phối lead phòng ban & trực chat đa kênh.',
    badgeClass: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
    selectClass: 'bg-amber-950/60 text-amber-200 border-amber-500/40',
  },
  SALE: {
    label: 'SALE (Nhân viên Sale)',
    desc: 'Tiếp nhận lead & trả lời trực tiếp 2 chiều tới khách hàng qua Zalo, Facebook, Telegram.',
    badgeClass: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
    selectClass: 'bg-emerald-950/60 text-emerald-200 border-emerald-500/40',
  },
  ENTERPRISE: {
    label: 'ENTERPRISE (Doanh nghiệp)',
    desc: 'Xem báo cáo phân tích thị trường BĐS & sử dụng Trợ lý AI tư vấn.',
    badgeClass: 'bg-blue-500/20 text-blue-300 border-blue-500/40',
    selectClass: 'bg-blue-950/60 text-blue-200 border-blue-500/40',
  },
  USER: {
    label: 'USER (Khách hàng)',
    desc: 'Tài khoản khách hàng thông thường, chat tư vấn tự động với Bot AI.',
    badgeClass: 'bg-slate-600/30 text-slate-200 border-slate-500/40',
    selectClass: 'bg-slate-800 text-slate-200 border-slate-500/40',
  },
};

const ALL_ROLES: UserRole[] = ['ADMIN', 'MANAGER', 'SALE', 'ENTERPRISE', 'USER'];

export const AdminPage: React.FC = () => {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('ALL');

  // Password reveal & copy states
  const [revealedPasswords, setRevealedPasswords] = useState<Record<number, boolean>>({});
  const [copiedId, setCopiedId] = useState<number | null>(null);

  // Toast alert
  const [toastMsg, setToastMsg] = useState('');
  const [errorBanner, setErrorBanner] = useState('');
  const [updatingId, setUpdatingId] = useState<number | null>(null);

  // Reset password modal
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [newPassword, setNewPassword] = useState('');
  const [isResetting, setIsResetting] = useState(false);
  const [resetSuccessMsg, setResetSuccessMsg] = useState('');
  const [resetErrorMsg, setResetErrorMsg] = useState('');

  // Set Role Modal
  const [roleModalUser, setRoleModalUser] = useState<User | null>(null);
  const [pendingRole, setPendingRole] = useState<UserRole>('ENTERPRISE');
  const [savingRole, setSavingRole] = useState(false);

  const showToast = (msg: string) => {
    setErrorBanner('');
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3500);
  };

  const showError = (msg: string) => {
    setToastMsg('');
    setErrorBanner(msg);
    setTimeout(() => setErrorBanner(''), 4000);
  };

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const data = await authApi.getAllUsers();
      setUsers(data);
    } catch (err) {
      console.error('Lỗi khi tải danh sách người dùng:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const togglePasswordReveal = (userId: number) => {
    setRevealedPasswords((prev) => ({
      ...prev,
      [userId]: !prev[userId],
    }));
  };

  const handleCopyPassword = (userId: number, password?: string) => {
    const pwd = password || '123456';
    navigator.clipboard.writeText(pwd);
    setCopiedId(userId);
    setTimeout(() => {
      setCopiedId(null);
    }, 2000);
  };

  const handleInlineRoleChange = async (targetUser: User, nextRole: UserRole) => {
    if (targetUser.role === nextRole) return;
    try {
      setUpdatingId(targetUser.id);
      const updated = await authApi.updateUserRole(targetUser.id, nextRole);
      setUsers((prev) => prev.map((u) => (u.id === targetUser.id ? updated : u)));
      showToast(`Đã cập nhật quyền (Role) của ${targetUser.full_name} thành ${nextRole}!`);
    } catch (err: any) {
      showError(err.response?.data?.detail || 'Không thể thay đổi vai trò của tài khoản này.');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleOpenRoleModal = (u: User) => {
    setRoleModalUser(u);
    setPendingRole(u.role);
  };

  const handleSaveRoleModal = async () => {
    if (!roleModalUser) return;
    try {
      setSavingRole(true);
      const updated = await authApi.updateUserRole(roleModalUser.id, pendingRole);
      setUsers((prev) => prev.map((u) => (u.id === roleModalUser.id ? updated : u)));
      setRoleModalUser(null);
      showToast(`Đã phân quyền ${updated.full_name} (${updated.email}) sang vai trò ${updated.role}!`);
    } catch (err: any) {
      showError(err.response?.data?.detail || 'Không thể cập nhật vai trò.');
    } finally {
      setSavingRole(false);
    }
  };

  const handleToggleStatus = async (targetUser: User) => {
    try {
      setUpdatingId(targetUser.id);
      const updated = await authApi.updateUserStatus(targetUser.id, !targetUser.is_active);
      setUsers((prev) => prev.map((u) => (u.id === targetUser.id ? updated : u)));
      showToast(
        updated.is_active
          ? `Đã kích hoạt lại tài khoản ${targetUser.email}`
          : `Đã tạm khóa tài khoản ${targetUser.email}`
      );
    } catch (err: any) {
      showError(err.response?.data?.detail || 'Không thể thay đổi trạng thái tài khoản.');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleOpenResetModal = (user: User) => {
    setSelectedUser(user);
    setNewPassword('123456');
    setResetSuccessMsg('');
    setResetErrorMsg('');
  };

  const handleConfirmResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUser) return;
    if (newPassword.length < 6) {
      setResetErrorMsg('Mật khẩu mới phải có tối thiểu 6 ký tự');
      return;
    }

    try {
      setIsResetting(true);
      setResetErrorMsg('');
      await authApi.resetPassword(selectedUser.id, newPassword);
      setResetSuccessMsg(`Đã đổi mật khẩu cho ${selectedUser.email} thành công!`);
      setUsers((prev) => prev.map((u) => (u.id === selectedUser.id ? { ...u, password_hint: newPassword } : u)));
      setTimeout(() => {
        setSelectedUser(null);
      }, 1300);
    } catch (err: any) {
      setResetErrorMsg(err.response?.data?.detail || 'Không thể đổi mật khẩu. Vui lòng thử lại.');
    } finally {
      setIsResetting(false);
    }
  };

  const filteredUsers = users.filter((u) => {
    const matchRole = roleFilter === 'ALL' || u.role === roleFilter;
    if (!matchRole) return false;
    const query = searchQuery.toLowerCase().trim();
    if (!query) return true;
    return (
      u.full_name?.toLowerCase().includes(query) ||
      u.email?.toLowerCase().includes(query) ||
      (u.company_name && u.company_name.toLowerCase().includes(query)) ||
      u.role?.toLowerCase().includes(query)
    );
  });

  const totalUsers = users.length;
  const adminCount = users.filter((u) => u.role === 'ADMIN').length;
  const staffCount = users.filter((u) => u.role === 'SALE' || u.role === 'MANAGER').length;
  const clientCount = users.filter((u) => u.role === 'ENTERPRISE' || u.role === 'USER').length;

  if (loading) return <LoadingSpinner text="Đang tải dữ liệu tài khoản quản trị..." />;

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Toast Notifications */}
      {toastMsg && (
        <div className="bg-emerald-600/95 backdrop-blur-md text-white px-4 py-3 rounded-xl shadow-2xl border border-emerald-400/40 flex items-center justify-between text-xs font-bold animate-fadeIn">
          <div className="flex items-center gap-2">
            <CheckCircle size={16} className="text-emerald-200 shrink-0" />
            <span>{toastMsg}</span>
          </div>
          <button onClick={() => setToastMsg('')} className="text-white/80 hover:text-white cursor-pointer ml-4">
            <X size={15} />
          </button>
        </div>
      )}

      {errorBanner && (
        <div className="bg-rose-600/95 backdrop-blur-md text-white px-4 py-3 rounded-xl shadow-2xl border border-rose-400/40 flex items-center justify-between text-xs font-bold animate-fadeIn">
          <div className="flex items-center gap-2">
            <XCircle size={16} className="text-rose-200 shrink-0" />
            <span>{errorBanner}</span>
          </div>
          <button onClick={() => setErrorBanner('')} className="text-white/80 hover:text-white cursor-pointer ml-4">
            <X size={15} />
          </button>
        </div>
      )}

      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#0D121F]/90 backdrop-blur-md p-6 rounded-2xl border border-white/10 shadow-2xl">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-gradient-to-br from-amber-500/20 to-amber-700/10 rounded-xl border border-amber-500/30 text-amber-400">
            <Shield size={28} />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-xl md:text-2xl font-black tracking-wide text-white uppercase">
                Quản Trị Tài Khoản & Phân Quyền (Set Role)
              </h1>
              <span className="px-2.5 py-0.5 text-xs font-bold bg-amber-500/20 text-amber-400 border border-amber-500/30 rounded-full">
                ADMIN ONLY
              </span>
            </div>
            <p className="text-xs md:text-sm text-slate-400 mt-1">
              Phân quyền vai trò (ADMIN, MANAGER, SALE, ENTERPRISE, USER), xem/cấp lại mật khẩu và khóa mở tài khoản tức thì
            </p>
          </div>
        </div>

        <button
          onClick={fetchUsers}
          className="self-start md:self-auto flex items-center gap-2 px-4 py-2.5 bg-[#131B2E] hover:bg-[#1C263D] border border-amber-500/30 hover:border-amber-500 text-amber-400 rounded-xl font-bold text-xs transition-all shadow-md active:scale-95 cursor-pointer"
        >
          <RefreshCw size={15} />
          <span>Làm mới danh sách</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#0D121F]/90 backdrop-blur-md p-4 rounded-xl border border-white/10 flex items-center gap-4">
          <div className="p-3 bg-blue-500/10 text-blue-400 rounded-xl border border-blue-500/20">
            <Users size={22} />
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">Tổng tài khoản</div>
            <div className="text-2xl font-black text-white mt-0.5">{totalUsers}</div>
          </div>
        </div>

        <div className="bg-[#0D121F]/90 backdrop-blur-md p-4 rounded-xl border border-white/10 flex items-center gap-4">
          <div className="p-3 bg-purple-500/10 text-purple-400 rounded-xl border border-purple-500/20">
            <ShieldAlert size={22} />
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">Quản Trị (Admin)</div>
            <div className="text-2xl font-black text-purple-400 mt-0.5">{adminCount}</div>
          </div>
        </div>

        <div className="bg-[#0D121F]/90 backdrop-blur-md p-4 rounded-xl border border-white/10 flex items-center gap-4">
          <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl border border-emerald-500/20">
            <Briefcase size={22} />
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">Sale & Quản Lý</div>
            <div className="text-2xl font-black text-emerald-400 mt-0.5">{staffCount}</div>
          </div>
        </div>

        <div className="bg-[#0D121F]/90 backdrop-blur-md p-4 rounded-xl border border-white/10 flex items-center gap-4">
          <div className="p-3 bg-amber-500/10 text-amber-400 rounded-xl border border-amber-500/20">
            <Building size={22} />
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">Khách / Enterprise</div>
            <div className="text-2xl font-black text-amber-400 mt-0.5">{clientCount}</div>
          </div>
        </div>
      </div>

      {/* Main Table Container */}
      <div className="bg-[#0D121F]/95 backdrop-blur-md rounded-2xl border border-white/10 shadow-2xl overflow-hidden">
        {/* Table Toolbar + Role Filter Pills */}
        <div className="p-4 border-b border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-3 bg-[#0A0E1A]">
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-2 mr-2">
              <Users size={18} className="text-amber-400" />
              <h3 className="font-bold text-white text-sm tracking-wide">
                Danh Sách ({filteredUsers.length})
              </h3>
            </div>

            {(['ALL', ...ALL_ROLES] as const).map((r) => (
              <button
                key={r}
                onClick={() => setRoleFilter(r)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-all cursor-pointer ${
                  roleFilter === r
                    ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-gold-sm'
                    : 'bg-[#131B2E] text-slate-300 border-white/10 hover:border-amber-500/40'
                }`}
              >
                {r === 'ALL' ? 'Tất cả' : r}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className="relative w-full lg:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={15} />
            <input
              type="text"
              placeholder="Tìm tên, email, sàn BĐS..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#131B2E] text-white placeholder-slate-400 text-xs pl-9 pr-4 py-2 rounded-xl border border-white/10 focus:border-amber-500 focus:outline-none transition-colors"
            />
          </div>
        </div>

        {/* Clean Responsive Table (fits cleanly without horizontal scroll clipping) */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-[#070A12] text-amber-400 font-bold text-[11px] uppercase tracking-wider border-b border-white/10">
                <th className="py-3 px-3">Thành Viên</th>
                <th className="py-3 px-2.5">Tài Khoản (Email)</th>
                <th className="py-3 px-2.5">Mật Khẩu</th>
                <th className="py-3 px-2.5">Đơn Vị / Sàn</th>
                <th className="py-3 px-2.5">Set Role (Phân Quyền)</th>
                <th className="py-3 px-2.5">Trạng Thái</th>
                <th className="py-3 px-3 text-right">Thao Tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400">
                    Không tìm thấy tài khoản nào phù hợp với bộ lọc.
                  </td>
                </tr>
              ) : (
                filteredUsers.map((u) => {
                  const isRevealed = !!revealedPasswords[u.id];
                  const rawPwd = u.password_hint || '123456';
                  const isCopied = copiedId === u.id;
                  const roleMeta = ROLE_CONFIG[u.role] || ROLE_CONFIG.ENTERPRISE;
                  const isBusy = updatingId === u.id;
                  const isSelf = currentUser?.id === u.id;

                  return (
                    <tr
                      key={u.id}
                      className="hover:bg-white/[0.04] transition-colors group bg-[#0D121F]"
                    >
                      {/* Full Name & Avatar */}
                      <td className="py-3 px-3">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-600 to-amber-400 flex items-center justify-center font-bold text-white text-xs shadow-md border border-amber-300/30 shrink-0">
                            {u.full_name ? u.full_name.charAt(0).toUpperCase() : 'U'}
                          </div>
                          <div className="min-w-0">
                            <div className="font-bold text-white group-hover:text-amber-400 transition-colors truncate max-w-[135px]" title={u.full_name}>
                              {u.full_name}
                            </div>
                            <div className="text-[10px] text-slate-400 whitespace-nowrap">
                              #{u.id} • {new Date(u.created_at).toLocaleDateString('vi-VN')}
                              {isSelf && <span className="text-amber-400 font-bold ml-1">• Bạn</span>}
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* Email */}
                      <td className="py-3 px-2.5">
                        <div className="flex items-center gap-1.5 text-slate-200 font-medium">
                          <Mail size={12} className="text-amber-400 shrink-0" />
                          <span className="font-mono text-xs truncate max-w-[155px]" title={u.email}>{u.email}</span>
                        </div>
                      </td>

                      {/* Password with Eye Reveal & Copy */}
                      <td className="py-3 px-2.5">
                        <div className="inline-flex items-center gap-1.5 bg-[#131B2E] px-2 py-1 rounded-lg border border-white/10">
                          <Key size={12} className="text-amber-400 shrink-0" />
                          <span className="font-mono font-bold text-xs tracking-wider min-w-[52px]">
                            {isRevealed ? (
                              <span className="text-amber-300 bg-amber-500/10 px-1 py-0.5 rounded">
                                {rawPwd}
                              </span>
                            ) : (
                              <span className="text-slate-400">••••••</span>
                            )}
                          </span>

                          <button
                            type="button"
                            onClick={() => togglePasswordReveal(u.id)}
                            title={isRevealed ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                            className="p-0.5 text-slate-400 hover:text-amber-400 hover:bg-white/5 rounded transition-colors cursor-pointer"
                          >
                            {isRevealed ? <EyeOff size={13} /> : <Eye size={13} />}
                          </button>

                          <button
                            type="button"
                            onClick={() => handleCopyPassword(u.id, rawPwd)}
                            title="Sao chép mật khẩu"
                            className="p-0.5 text-slate-400 hover:text-emerald-400 hover:bg-white/5 rounded transition-colors cursor-pointer"
                          >
                            {isCopied ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
                          </button>
                        </div>
                      </td>

                      {/* Company Name */}
                      <td className="py-3 px-2.5">
                        <div className="flex items-center gap-1.5 text-slate-300">
                          <Building size={12} className="text-slate-500 shrink-0" />
                          <span className="truncate max-w-[115px]" title={u.company_name || 'Khách cá nhân'}>
                            {u.company_name || 'Khách cá nhân'}
                          </span>
                        </div>
                      </td>

                      {/* Inline Set Role Selector */}
                      <td className="py-3 px-2.5">
                        <div className="flex items-center gap-1.5">
                          <select
                            aria-label={`Set role cho ${u.full_name}`}
                            value={u.role}
                            disabled={isBusy}
                            onChange={(e) => handleInlineRoleChange(u, e.target.value as UserRole)}
                            className={`px-2 py-1 rounded-lg text-[11px] font-bold border focus:outline-none focus:border-amber-400 cursor-pointer transition-all disabled:opacity-50 ${roleMeta.selectClass}`}
                          >
                            {ALL_ROLES.map((r) => (
                              <option key={r} value={r} className="bg-[#0D121F] text-white font-semibold">
                                {r}
                              </option>
                            ))}
                          </select>
                          {isBusy && <RefreshCw size={12} className="animate-spin text-amber-400" />}
                        </div>
                      </td>

                      {/* Interactive Status Toggle */}
                      <td className="py-3 px-2.5 whitespace-nowrap">
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => handleToggleStatus(u)}
                          title="Nhấn để bật / tắt trạng thái tài khoản"
                          className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2 py-1 rounded-full border transition-all cursor-pointer disabled:opacity-50 ${
                            u.is_active
                              ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/25 hover:bg-emerald-500/20'
                              : 'text-rose-400 bg-rose-500/10 border-rose-500/25 hover:bg-rose-500/20'
                          }`}
                        >
                          {u.is_active ? (
                            <>
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                              Hoạt động
                            </>
                          ) : (
                            <>
                              <XCircle size={12} />
                              Vô hiệu
                            </>
                          )}
                        </button>
                      </td>

                      {/* Actions: Set Role Modal + Reset Password */}
                      <td className="py-3 px-3 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            onClick={() => handleOpenRoleModal(u)}
                            className="inline-flex items-center gap-1 px-2 py-1.5 bg-purple-500/15 hover:bg-purple-500 hover:text-white text-purple-300 font-bold text-[11px] rounded-lg border border-purple-500/30 transition-all cursor-pointer active:scale-95"
                            title="Mở bảng phân quyền chi tiết"
                          >
                            <UserCog size={12} />
                            <span>Set Role</span>
                          </button>

                          <button
                            onClick={() => handleOpenResetModal(u)}
                            className="inline-flex items-center gap-1 px-2 py-1.5 bg-[#1C263D] hover:bg-amber-500 hover:text-slate-950 text-amber-400 font-bold text-[11px] rounded-lg border border-amber-500/30 transition-all cursor-pointer active:scale-95"
                            title="Đặt lại mật khẩu cho tài khoản này"
                          >
                            <KeyRound size={12} />
                            <span>Đổi MK</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Table Footer info */}
        <div className="p-4 bg-[#0A0E1A] border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-2">
          <div className="flex items-center gap-2">
            <Sparkles size={14} className="text-amber-400" />
            <span>
              Mẹo: Chọn nhanh vai trò ở cột <strong>Set Role</strong> hoặc bấm nút <strong>Set Role</strong> để xem mô tả quyền hạn từng cấp bậc.
            </span>
          </div>
          <div>
            Mật khẩu mặc định hệ thống: <strong className="text-amber-400 font-mono">123456</strong>
          </div>
        </div>
      </div>

      {/* Modal Set Role (Phân Quyền Chi Tiết) */}
      {roleModalUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-[#0D121F] border border-purple-500/40 rounded-2xl w-full max-w-lg p-6 shadow-2xl relative text-left">
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-purple-500/15 border border-purple-500/30 rounded-xl text-purple-400">
                  <Award size={22} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Phân Quyền Tài Khoản (Set Role)</h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Cấp quyền truy cập phù hợp cho <strong>{roleModalUser.full_name}</strong> ({roleModalUser.email})
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setRoleModalUser(null)}
                className="p-1.5 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-2.5 mb-5">
              {ALL_ROLES.map((r) => {
                const cfg = ROLE_CONFIG[r];
                const isSelected = pendingRole === r;
                return (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setPendingRole(r)}
                    className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer flex items-start justify-between gap-3 ${
                      isSelected
                        ? 'bg-amber-500/15 border-amber-500 shadow-gold-sm'
                        : 'bg-[#131B2E] border-white/10 hover:border-white/25'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold border ${cfg.badgeClass}`}>
                          {r}
                        </span>
                        <span className="font-bold text-white text-xs">{cfg.label}</span>
                      </div>
                      <p className="text-[11px] text-slate-300 mt-1.5 leading-relaxed">{cfg.desc}</p>
                    </div>
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 ${
                        isSelected ? 'border-amber-400 bg-amber-500 text-slate-950' : 'border-slate-600'
                      }`}
                    >
                      {isSelected && <Check size={12} strokeWidth={3} />}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-white/10">
              <button
                type="button"
                onClick={() => setRoleModalUser(null)}
                className="px-4 py-2 bg-white/5 hover:bg-white/10 text-slate-300 font-bold text-xs rounded-xl cursor-pointer"
              >
                Hủy
              </button>
              <button
                type="button"
                disabled={savingRole}
                onClick={handleSaveRoleModal}
                className="px-5 py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-extrabold text-xs rounded-xl flex items-center gap-2 shadow-gold-sm cursor-pointer disabled:opacity-50"
              >
                <UserCog size={14} />
                <span>{savingRole ? 'Đang lưu...' : `Lưu Role (${pendingRole})`}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Đổi/Reset Mật Khẩu */}
      {selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-[#0D121F] border border-amber-500/30 rounded-2xl w-full max-w-md p-6 shadow-2xl relative text-left">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-amber-400">
                <Lock size={24} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Đổi Mật Khẩu Tài Khoản</h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Cập nhật mật khẩu mới cho thành viên hệ thống
                </p>
              </div>
            </div>

            <div className="p-3 bg-[#131B2E] rounded-xl border border-white/5 mb-5 space-y-1.5 text-xs text-slate-300">
              <div className="flex justify-between">
                <span className="text-slate-400">Họ và tên:</span>
                <span className="font-bold text-white">{selectedUser.full_name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Email:</span>
                <span className="font-mono text-amber-400">{selectedUser.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Vai trò:</span>
                <span className="font-bold">{selectedUser.role}</span>
              </div>
            </div>

            <form onSubmit={handleConfirmResetPassword} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                  Mật khẩu mới
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    minLength={6}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Nhập mật khẩu mới (tối thiểu 6 ký tự)..."
                    className="w-full bg-[#131B2E] text-white font-mono text-sm px-4 py-2.5 rounded-xl border border-white/10 focus:border-amber-500 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setNewPassword('123456')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 px-2 py-1 text-[11px] font-bold bg-[#1C263D] text-amber-400 hover:bg-amber-500 hover:text-slate-900 rounded-md border border-amber-500/20 transition-all cursor-pointer"
                  >
                    123456
                  </button>
                </div>
                <p className="text-[11px] text-slate-400 mt-1.5">
                  Gợi ý: Nhấn &quot;123456&quot; để reset về mật khẩu mặc định nhanh chóng.
                </p>
              </div>

              {resetSuccessMsg && (
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs rounded-xl flex items-center gap-2">
                  <CheckCircle size={16} />
                  <span>{resetSuccessMsg}</span>
                </div>
              )}

              {resetErrorMsg && (
                <div className="p-3 bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs rounded-xl flex items-center gap-2">
                  <XCircle size={16} />
                  <span>{resetErrorMsg}</span>
                </div>
              )}

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  disabled={isResetting}
                  onClick={() => setSelectedUser(null)}
                  className="px-4 py-2 bg-white/5 hover:bg-white/10 text-slate-300 font-bold text-sm rounded-xl transition-colors cursor-pointer"
                >
                  Đóng
                </button>
                <button
                  type="submit"
                  disabled={isResetting}
                  className="px-5 py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-sm rounded-xl transition-all shadow-md disabled:opacity-50 flex items-center gap-2 cursor-pointer"
                >
                  {isResetting ? (
                    <>
                      <RefreshCw size={14} className="animate-spin" />
                      <span>Đang lưu...</span>
                    </>
                  ) : (
                    <>
                      <KeyRound size={14} />
                      <span>Lưu mật khẩu mới</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
export default AdminPage;
