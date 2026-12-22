import { useAuth } from '../contexts/AuthContext';
import React, { useEffect, useState, useRef } from 'react';
import { zaloApi, ZaloCustomerItem, ZaloMessageItem, ZaloRuleItem, ZaloDepartment } from '../api/zaloApi';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';
import {
  MessageSquare,
  Bot,
  User as UserIcon,
  Send,
  Zap,
  Building2,
  CheckCircle2,
  Search,
  ArrowRightLeft,
  Calendar,
  Sparkles,
  Phone,
  Home,
  DollarSign,
  Plus,
  Trash2,
  Play,
  TrendingUp,
  Share2,
  Check,
  Radio,
  Wifi,
  ExternalLink,
  Copy,
  ShieldCheck,
  RefreshCw,
  Sliders,
} from 'lucide-react';

export const ZaloAssistantPage: React.FC = () => {
  const { user } = useAuth();
  const isAdmin = user?.role === 'ADMIN' || user?.role === 'MANAGER' || user?.role === 'SALE';
  const [activeTab, setActiveTab] = useState<'chat' | 'rules' | 'stats' | 'webhook'>('chat');
  const [overview, setOverview] = useState<any>(null);
  const [departments, setDepartments] = useState<ZaloDepartment[]>([]);
  const [conversations, setConversations] = useState<ZaloCustomerItem[]>([]);
  const [selectedConv, setSelectedConv] = useState<ZaloCustomerItem | null>(null);
  const [messages, setMessages] = useState<ZaloMessageItem[]>([]);
  const [rules, setRules] = useState<ZaloRuleItem[]>([]);

  // Filters & State
  const [selectedDeptId, setSelectedDeptId] = useState<string>('ALL');
  const [selectedChannel, setSelectedChannel] = useState<string>('ALL');
  const [search, setSearch] = useState('');
  const [inputMsg, setInputMsg] = useState('');
  const [senderRole, setSenderRole] = useState<'CUSTOMER' | 'STAFF'>('CUSTOMER');
  const [triggeringBot, setTriggeringBot] = useState(false);
  const [sending, setSending] = useState(false);
  const [loading, setLoading] = useState(true);
  const [syncingSocial, setSyncingSocial] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  // Simulation Modal
  const [showSimModal, setShowSimModal] = useState(false);
  const [simName, setSimName] = useState('Lê Hoàng Phúc Lộc');
  const [simZaloId, setSimZaloId] = useState('zalo_lehoanphucloc_real');
  const [simChannel, setSimChannel] = useState<'TIKTOK' | 'FACEBOOK' | 'ZALO'>('ZALO');
  const [simPhone, setSimPhone] = useState('0346611687');
  const [simText, setSimText] = useState('Chào bạn, mình muốn tìm mua căn hộ ở The Global City tầm giá 3-4 tỷ');
  const [simLoading, setSimLoading] = useState(false);

  // Auto-reply rule creation
  const [newKeyword, setNewKeyword] = useState('');
  const [newResponse, setNewResponse] = useState('');
  const [newProject, setNewProject] = useState('Vinhomes Grand Park');
  const [newTargetDept, setNewTargetDept] = useState('CONSULTATION');
  const [savingRule, setSavingRule] = useState(false);

  // Sandbox testing
  const [testKeywordInput, setTestKeywordInput] = useState('Anh muốn đi xem nhà mẫu Vinhomes cuối tuần này');
  const [testResult, setTestResult] = useState<any>(null);

  // Zalo OA & Webhook Real-time Config
  const [zaloConfig, setZaloConfig] = useState<any>(null);
  const [configOaToken, setConfigOaToken] = useState('');
  const [configOaId, setConfigOaId] = useState('');
  const [configAppId, setConfigAppId] = useState('');
  const [configAppSecret, setConfigAppSecret] = useState('');
  const [configNgrokUrl, setConfigNgrokUrl] = useState('');
  const [savingConfig, setSavingConfig] = useState(false);
  const [wsConnected, setWsConnected] = useState(false);
  const [testWebhookMsg, setTestWebhookMsg] = useState('Chào em, bảng giá căn hộ Vinhomes Grand Park bao nhiêu? Anh muốn đặt lịch xem nhà mẫu.');
  const [dispatchingTest, setDispatchingTest] = useState(false);
  const [copiedWebhook, setCopiedWebhook] = useState(false);

  // Facebook Messenger Config
  const [fbConfig, setFbConfig] = useState<any>(null);
  const [fbPageToken, setFbPageToken] = useState('');
  const [savingFbConfig, setSavingFbConfig] = useState(false);
  const [copiedFbUrl, setCopiedFbUrl] = useState(false);
  const [copiedFbToken, setCopiedFbToken] = useState(false);
  const [testFbMsg, setTestFbMsg] = useState('Em ơi cho anh hỏi chính sách thanh toán The Global City bên mình thế nào?');
  const [dispatchingFb, setDispatchingFb] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const loadData = async () => {
    try {
      const [ov, depts, convs, rls, cfg, fbCfg] = await Promise.all([
        zaloApi.getOverview(),
        zaloApi.getDepartments(),
        zaloApi.getConversations(
          selectedDeptId !== 'ALL' ? Number(selectedDeptId) : undefined,
          search || undefined,
          selectedChannel !== 'ALL' ? selectedChannel : undefined
        ),
        zaloApi.getRules(),
        zaloApi.getZaloConfig().catch(() => null),
        zaloApi.getFacebookConfig().catch(() => null),
      ]);
      setOverview(ov);
      setDepartments(depts);
      setConversations(convs);
      setRules(rls);
      if (cfg) {
        setZaloConfig(cfg);
        if (cfg.oa_id) setConfigOaId(cfg.oa_id);
        if (cfg.app_id) setConfigAppId(cfg.app_id);
        if (cfg.webhook_base_url) setConfigNgrokUrl(cfg.webhook_base_url);
      }
      if (fbCfg) {
        setFbConfig(fbCfg);
      }
      if (convs.length > 0 && !selectedConv) {
        setSelectedConv(convs[0]);
      } else if (selectedConv) {
        const updated = convs.find((c) => c.id === selectedConv.id);
        if (updated) setSelectedConv(updated);
      }
    } catch (err) {
      console.error('Zalo load data error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [selectedDeptId, selectedChannel, search]);

  useEffect(() => {
    if (selectedConv) {
      zaloApi.getMessages(selectedConv.id).then(setMessages).catch(console.error);
    }
  }, [selectedConv?.id]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Lắng nghe sự kiện thời gian thực từ Zalo OA Webhook qua WebSocket
  useEffect(() => {
    const wsProtocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const wsHost = window.location.hostname === 'localhost' ? 'localhost:8000' : `${window.location.hostname}:8000`;
    const wsUrl = `${wsProtocol}//${wsHost}/ws/zalo`;

    let ws: WebSocket | null = null;
    let pingInterval: any = null;

    try {
      ws = new WebSocket(wsUrl);
      ws.onopen = () => {
        setWsConnected(true);
        console.log('⚡ [WebSocket Zalo] Đã kết nối thời gian thực');
        pingInterval = setInterval(() => {
          if (ws && ws.readyState === WebSocket.OPEN) {
            ws.send(JSON.stringify({ action: 'ping' }));
          }
        }, 15000);
      };

      ws.onclose = () => {
        setWsConnected(false);
      };

      ws.onerror = () => {
        setWsConnected(false);
      };

      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          if (data.event === 'NEW_MESSAGE') {
            if (selectedConv && selectedConv.id === data.conversation_id) {
              setMessages((prev) => {
                const newItems = [...prev];
                if (data.message && !newItems.some((m) => m.id === data.message.id)) {
                  newItems.push(data.message);
                }
                if (data.bot_reply && !newItems.some((m) => m.id === data.bot_reply.id)) {
                  newItems.push(data.bot_reply);
                }
                return newItems;
              });
            }
            zaloApi.getConversations().then(setConversations).catch(console.error);
            showNotification(`💬 Có tin nhắn mới: ${data.message?.content?.slice(0, 40)}...`);
          } else if (data.event === 'NEW_ZALO_WEBHOOK_MESSAGE' || data.event === 'NEW_SIMULATE_MESSAGE') {
            zaloApi.getConversations().then((updatedConvs) => {
              setConversations(updatedConvs);
              const target = updatedConvs.find((c) => c.id === data.conversation_id);
              if (target) {
                setSelectedConv(target);
              }
            }).catch(console.error);
            if (data.conversation_id) {
              zaloApi.getMessages(data.conversation_id).then(setMessages).catch(console.error);
            }
            showNotification(`⚡ [Zalo Webhook Real-time] Khách ${data.customer?.name || 'Zalo'} vừa gửi tin: "${data.customer_message?.content?.slice(0, 35)}..."`);
          }
        } catch (e) {
          console.error('WS parse error:', e);
        }
      };
    } catch (e) {
      console.warn('WS Init failed:', e);
    }

    return () => {
      if (pingInterval) clearInterval(pingInterval);
      if (ws) ws.close();
    };
  }, [selectedConv?.id]);

  const showNotification = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 5000);
  };

  // Đồng bộ 3 tài khoản: TikTok, Facebook, Zalo vào Web Chat
  const handleSync3Accounts = async () => {
    setSyncingSocial(true);
    try {
      await zaloApi.sync3SocialAccounts();
      showNotification('🎉 Đã nạp thành công 3 tài khoản MXH (TikTok, Facebook, Zalo) vào Web Chat và Bot AI đã tự động phân luồng!');
      const updatedConvs = await zaloApi.getConversations();
      setConversations(updatedConvs);
      if (updatedConvs.length > 0) {
        const tiktokAcc = updatedConvs.find((c) => c.channel === 'TIKTOK') || updatedConvs[0];
        setSelectedConv(tiktokAcc);
      }
      const ov = await zaloApi.getOverview();
      setOverview(ov);
    } catch (err) {
      console.error('Sync accounts error:', err);
    } finally {
      setSyncingSocial(false);
    }
  };

  // Gửi tin nhắn nhanh từ 1 trong 3 tài khoản MXH thật
  const handleQuickSendAccount = async (channel: 'TIKTOK' | 'FACEBOOK' | 'ZALO') => {
    setSending(true);
    try {
      let name = '';
      let zid = '';
      let text = '';
      const phone = '0346611687';

      if (channel === 'TIKTOK') {
        name = 'iplok180';
        zid = 'tiktok_iplok180_real';
        text = 'Dự án Masteri Centre Point có vị trí và tiến độ thanh toán như thế nào bạn ơi?';
      } else if (channel === 'FACEBOOK') {
        name = 'Lê Hoàng Phúc Lộc';
        zid = 'fb_lehoanphucloc_real';
        text = 'Em ơi anh thấy bài quảng cáo trên Facebook dự án Vinhomes Grand Park, gửi bảng giá 2PN cho anh nhé!';
      } else {
        name = 'Lê Hoàng Phúc Lộc';
        zid = 'zalo_lehoanphucloc_real';
        text = 'Chào bạn, mình quan tâm căn hộ The Global City, hướng dẫn mình quy trình đặt cọc giữ chỗ 50 triệu nhé!';
      }

      await zaloApi.simulateMessage(zid, name, text, channel, phone);
      const updatedConvs = await zaloApi.getConversations();
      setConversations(updatedConvs);
      const target = updatedConvs.find((c) => c.customer_zalo_id === zid) || updatedConvs[0];
      if (target) setSelectedConv(target);
      const ov = await zaloApi.getOverview();
      setOverview(ov);
      showNotification(`✅ Đã gửi tin nhắn từ tài khoản ${channel} (${name})! Bot AI đã trả lời & phân luồng tự động.`);
    } catch (err) {
      console.error('Quick send error:', err);
    } finally {
      setSending(false);
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMsg.trim() || !selectedConv) return;
    const textToSend = inputMsg.trim();
    setInputMsg('');
    setSending(true);
    try {
      const roleToSend = isAdmin ? senderRole : 'CUSTOMER';
    const res = await zaloApi.sendMessage(selectedConv.id, textToSend, roleToSend);
      if (res.bot_reply) {
        setMessages((prev) => [
          ...prev,
          {
            id: res.id,
            sender_type: res.sender_type,
            sender_name: res.sender_name,
            content: res.content,
            created_at: res.created_at,
          },
          {
            id: res.bot_reply.id,
            sender_type: res.bot_reply.sender_type,
            sender_name: res.bot_reply.sender_name,
            content: res.bot_reply.content,
            created_at: res.bot_reply.created_at,
          },
        ]);
        if (res.department_id) {
          setSelectedConv((prev) =>
            prev ? { ...prev, department_id: res.department_id, department_name: res.department_name } : prev
          );
        }
      } else {
        setMessages((prev) => [...prev, res]);
        if (res.zalo_dispatch_status) {
          if (res.zalo_dispatch_status.error === 0) {
            showNotification('🚀 Tin nhắn của Sale đã được đẩy thẳng xuống Zalo điện thoại của khách thành công!');
          } else if (res.zalo_dispatch_status.simulated) {
            showNotification('💬 Đã lưu tin phản hồi của Sale lên Web! (Cần nạp Access Token ở tab Webhook để đẩy xuống Zalo phone)');
          } else {
            showNotification(`ℹ️ Đã lưu trên Web. Zalo CS: ${res.zalo_dispatch_status.message || 'Chờ Access Token'}`);
          }
        }
      }
      await loadData();
    } catch (err) {
      console.error('Send error:', err);
    } finally {
      setSending(false);
    }
  };

  const handleTriggerBot = async () => {
    if (!selectedConv) return;
    setTriggeringBot(true);
    try {
      const botRes = await zaloApi.triggerBotReply(selectedConv.id);
      setMessages((prev) => [...prev, botRes]);
      if (botRes.department_id) {
        setSelectedConv((prev) =>
          prev ? { ...prev, department_id: botRes.department_id, department_name: botRes.department_name } : prev
        );
      }
      await loadData();
    } catch (err) {
      console.error('Trigger bot error:', err);
    } finally {
      setTriggeringBot(false);
    }
  };

  const handleSimulate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!simText.trim()) return;
    setSimLoading(true);
    try {
      await zaloApi.simulateMessage(simZaloId, simName, simText.trim(), simChannel, simPhone);
      setShowSimModal(false);
      await loadData();
      const updatedList = await zaloApi.getConversations();
      const target = updatedList.find((c) => c.customer_zalo_id === simZaloId) || updatedList[0];
      if (target) setSelectedConv(target);
      showNotification(`✅ Đã gửi tin từ tài khoản ${simChannel}!`);
    } catch (err) {
      console.error('Simulate error:', err);
    } finally {
      setSimLoading(false);
    }
  };

  const handleSaveConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingConfig(true);
    try {
      const res = await zaloApi.updateZaloConfig({
        oa_access_token: configOaToken || undefined,
        oa_id: configOaId || undefined,
        app_id: configAppId || undefined,
        app_secret: configAppSecret || undefined,
        webhook_base_url: configNgrokUrl || undefined,
      });
      setZaloConfig(res.config);
      showNotification('✅ Đã lưu cấu hình Zalo OA & Webhook thành công!');
    } catch (err) {
      console.error('Save config error:', err);
      showNotification('❌ Lỗi khi lưu cấu hình');
    } finally {
      setSavingConfig(false);
    }
  };

  const handleTestWebhookDispatch = async () => {
    if (!testWebhookMsg.trim()) return;
    setDispatchingTest(true);
    try {
      await zaloApi.testWebhookDispatch(testWebhookMsg, 'Lê Hoàng Phúc Lộc', '0346611687');
      showNotification('⚡ Đã bắn Webhook Zalo! Dữ liệu đã nhảy vào Khung Trực Chat.');
      setActiveTab('chat');
    } catch (err) {
      console.error('Test webhook error:', err);
      showNotification('❌ Lỗi bắn Webhook thử nghiệm');
    } finally {
      setDispatchingTest(false);
    }
  };

  const handleCopyWebhookUrl = () => {
    const url = zaloConfig?.webhook_url || `${window.location.protocol}//${window.location.hostname}:8000/api/zalo/webhook`;
    navigator.clipboard.writeText(url);
    setCopiedWebhook(true);
    showNotification('📋 Đã copy link Webhook Zalo vào clipboard!');
    setTimeout(() => setCopiedWebhook(false), 3000);
  };

  const handleCopyFbUrl = () => {
    const url = fbConfig?.webhook_url || `${window.location.protocol}//${window.location.hostname}:8000/api/facebook/webhook`;
    navigator.clipboard.writeText(url);
    setCopiedFbUrl(true);
    showNotification('📋 Đã copy Callback URL Facebook vào clipboard!');
    setTimeout(() => setCopiedFbUrl(false), 3000);
  };

  const handleCopyFbToken = () => {
    const tok = fbConfig?.verify_token || 'propanalytics_fb_verify_token_2026';
    navigator.clipboard.writeText(tok);
    setCopiedFbToken(true);
    showNotification('📋 Đã copy Verify Token Facebook vào clipboard!');
    setTimeout(() => setCopiedFbToken(false), 3000);
  };

  const handleSaveFbConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fbPageToken.trim()) return;
    setSavingFbConfig(true);
    try {
      const res = await zaloApi.updateFacebookConfig({ page_access_token: fbPageToken });
      setFbConfig(res.config);
      showNotification('✅ Đã lưu cấu hình Facebook Page Access Token!');
    } catch (err) {
      console.error(err);
      showNotification('❌ Lỗi khi lưu cấu hình Facebook');
    } finally {
      setSavingFbConfig(false);
    }
  };

  const handleTestFacebookDispatch = async () => {
    if (!testFbMsg.trim()) return;
    setDispatchingFb(true);
    try {
      await zaloApi.testFacebookDispatch(testFbMsg, 'Lê Hoàng Phúc Lộc (FB)', '8899776655');
      showNotification('⚡ Đã bắn Webhook Facebook! Cuộc trò chuyện đã nhảy vào Khung Chat.');
      setActiveTab('chat');
    } catch (err) {
      console.error('Test FB error:', err);
      showNotification('❌ Lỗi bắn Webhook Facebook');
    } finally {
      setDispatchingFb(false);
    }
  };

  const handleAssignDept = async (deptId: number) => {
    if (!selectedConv) return;
    try {
      await zaloApi.assignDepartment(selectedConv.id, deptId);
      await loadData();
      const target = departments.find((d) => d.id === deptId);
      if (target) {
        setSelectedConv((prev) =>
          prev ? { ...prev, department_id: deptId, department_name: target.name, department_color: target.color } : prev
        );
      }
    } catch (err) {
      console.error('Assign error:', err);
    }
  };

  const handleCreateRule = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKeyword.trim() || !newResponse.trim()) return;
    setSavingRule(true);
    try {
      await zaloApi.createRule({
        keyword: newKeyword.trim(),
        response_text: newResponse.trim(),
        related_project: newProject,
        target_department: newTargetDept,
        priority: 15,
        is_active: true,
      });
      setNewKeyword('');
      setNewResponse('');
      const rls = await zaloApi.getRules();
      setRules(rls);
      showNotification('✅ Đã thêm quy tắc phản hồi AI mới thành công!');
    } catch (err) {
      console.error('Create rule error:', err);
    } finally {
      setSavingRule(false);
    }
  };

  const handleDeleteRule = async (id: number) => {
    if (!window.confirm('Xóa quy tắc này?')) return;
    try {
      await zaloApi.deleteRule(id);
      const rls = await zaloApi.getRules();
      setRules(rls);
    } catch (err) {
      console.error('Delete error:', err);
    }
  };

  const handleRunSandbox = (e: React.FormEvent) => {
    e.preventDefault();
    const query = testKeywordInput.toLowerCase();
    const matched = rules.find((r) => r.is_active && query.includes(r.keyword.toLowerCase()));
    if (matched) {
      setTestResult({
        matched: true,
        keyword: matched.keyword,
        target_department: matched.target_department,
        response_text: matched.response_text,
      });
    } else {
      setTestResult({
        matched: false,
        response_text: 'Dạ PropAnalytics AI đã nhận thông tin quan tâm của Quý Khách đối với dự án! Chuyên viên tư vấn môi giới sẽ liên hệ lại ngay ạ!',
      });
    }
  };

  // Helper render Channel Badge
  const renderChannelBadge = (ch?: string) => {
    const norm = (ch || 'ZALO').toUpperCase();
    if (norm === 'TELEGRAM') {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-sky-50 text-sky-600 border border-sky-200">
          <span>✈️</span>
          <span>Telegram</span>
        </span>
      );
    }
    if (norm === 'TIKTOK') {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-neutral-900 text-pink-400 border border-pink-500/30">
          <span>🎵</span>
          <span>TikTok</span>
        </span>
      );
    }
    if (norm === 'FACEBOOK') {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
          <span>🔵</span>
          <span>Facebook</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
        <span>💬</span>
        <span>Zalo OA</span>
      </span>
    );
  };

  const renderMessageContent = (content?: string) => {
    if (!content) return '';
    return content.replace(/<[^>]+>/g, '');
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      {/* Toast Alert */}
      {toastMsg && (
        <div className="bg-emerald-600 text-white p-3.5 rounded-xl shadow-lg flex items-center justify-between text-xs font-semibold animate-in fade-in slide-in-from-top duration-300">
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4" />
            <span>{toastMsg}</span>
          </div>
          <button onClick={() => setToastMsg('')} className="text-white/80 hover:text-white font-bold cursor-pointer">
            ✕
          </button>
        </div>
      )}

      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-900 rounded-2xl p-6 text-white shadow-xl border border-blue-900/40 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-semibold backdrop-blur-xs mb-2 border border-blue-400/20">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Trợ Lý AI Đa Kênh MXH: TikTok • Facebook • Zalo OA</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight">Hệ Thống Trực Chat & Điều Phối 5 Phòng Ban</h1>
          <p className="text-xs text-slate-300 mt-1 max-w-2xl leading-relaxed">
            Thu thập & tiếp nhận khách hàng từ cả 3 kênh: <strong>TikTok, Facebook, Zalo</strong> ➔ AI tự động trả lời bảng giá, nhà mẫu, đặt cọc ➔ Tự động chuyển lead sang Phòng Sale hoặc Kế Toán.
          </p>
        </div>

        {isAdmin && (
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            onClick={handleSync3Accounts}
            disabled={syncingSocial}
            className="px-4 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold rounded-xl text-xs flex items-center gap-2 shadow-lg shadow-emerald-600/30 transition-all cursor-pointer"
            title="Tạo và nạp 3 tài khoản: TikTok, Facebook, Zalo vào Web Chat"
          >
            <Share2 className="w-4 h-4" />
            <span>{syncingSocial ? 'Đang nạp dữ liệu...' : '🚀 Nạp 3 Tài Khoản (TikTok, FB, Zalo)'}</span>
          </button>

          <button
            onClick={() => setShowSimModal(true)}
            className="px-4 py-2.5 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-white font-bold shadow-gold-sm rounded-xl text-xs flex items-center gap-2 shadow-lg shadow-blue-600/30 transition-all cursor-pointer"
          >
            <Zap className="w-4 h-4 fill-current" />
            <span>⚡ Giả Lập Khách Nhắn Tin</span>
          </button>
        </div>
      )}
      </div>

      {/* 4 KPIs Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card-dark rounded-xl p-4 border border-white/5 shadow-xs">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Tổng Lead Khách BĐS</span>
          <div className="text-2xl font-extrabold text-white mt-1">{overview?.total_leads || 0}</div>
          <div className="text-[11px] text-emerald-600 font-semibold mt-1">Đa kênh: TikTok, Facebook, Zalo</div>
        </div>

        <div className="card-dark rounded-xl p-4 border border-white/5 shadow-xs">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Đã Tham Quan Nhà Mẫu</span>
          <div className="text-2xl font-extrabold text-blue-600 mt-1">{overview?.visited_leads || 0}</div>
          <div className="text-[11px] text-slate-400 mt-1">Phòng Sale tiếp nhận đón khách</div>
        </div>

        <div className="card-dark rounded-xl p-4 border border-white/5 shadow-xs">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Khách Đã Vào Cọc (Booking)</span>
          <div className="text-2xl font-extrabold text-emerald-600 mt-1">{overview?.deposited_leads || 0}</div>
          <div className="text-[11px] text-slate-400 mt-1">Phòng Kế Toán xuất phiếu thu</div>
        </div>

        <div className="card-dark rounded-xl p-4 border border-white/5 shadow-xs">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Quy Tắc AI Auto-Reply</span>
          <div className="text-2xl font-extrabold text-indigo-600 mt-1">{overview?.total_rules || 0}</div>
          <div className="text-[11px] text-slate-400 mt-1">Từ khóa giá bán, pháp lý, cọc, vay</div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex items-center gap-2 border-b border-white/10">
        <button
          onClick={() => setActiveTab('chat')}
          className={`px-4 py-2.5 text-xs font-bold border-b-2 transition-all flex items-center gap-1.5 cursor-pointer ${
            activeTab === 'chat'
              ? 'border-gold-500 text-gold-400'
              : 'border-transparent text-slate-500 hover:text-slate-200'
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          <span>Khung Trực Chat & Điều Phối Phòng Ban</span>
        </button>

        <button
          onClick={() => setActiveTab('rules')}
          className={`px-4 py-2.5 text-xs font-bold border-b-2 transition-all flex items-center gap-1.5 cursor-pointer ${
            activeTab === 'rules'
              ? 'border-gold-500 text-gold-400'
              : 'border-transparent text-slate-500 hover:text-slate-200'
          }`}
        >
          <Bot className="w-4 h-4" />
          <span>Cấu Hình Từ Khóa AI BĐS (Auto-Reply)</span>
        </button>

        <button
          onClick={() => setActiveTab('stats')}
          className={`px-4 py-2.5 text-xs font-bold border-b-2 transition-all flex items-center gap-1.5 cursor-pointer ${
            activeTab === 'stats'
              ? 'border-gold-500 text-gold-400'
              : 'border-transparent text-slate-500 hover:text-slate-200'
          }`}
        >
          <Building2 className="w-4 h-4" />
          <span>Báo Cáo Đa Kênh & Phòng Ban</span>
        </button>

        <button
          onClick={() => setActiveTab('webhook')}
          className={`px-4 py-2.5 text-xs font-bold border-b-2 transition-all flex items-center gap-1.5 cursor-pointer ${
            activeTab === 'webhook'
              ? 'border-sky-600 text-sky-600 bg-sky-50/50'
              : 'border-transparent text-slate-500 hover:text-slate-200'
          }`}
        >
          <Radio className="w-4 h-4 text-sky-600" />
          <span>Kết Nối 2 Chiều Thật (Telegram • Zalo • Facebook)</span>
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse ml-1" title="2-way Active" />
        </button>
      </div>

      {/* TAB 1: LIVE CHAT & DEPARTMENT ROUTING */}
      {activeTab === 'chat' && (
        <div className="h-[700px] grid grid-cols-12 gap-4">
          {/* Left: Conversation List */}
          <div className="col-span-12 md:col-span-4 lg:col-span-3 card-dark border border-white/5 shadow-dark flex flex-col overflow-hidden">
            <div className="p-3 border-b border-white/5 space-y-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Tìm khách hàng, số ĐT..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-[#0A0E1A] border border-white/10 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-600"
                />
              </div>

              {/* Channel Filter Pills */}
              <div className="grid grid-cols-5 gap-1 p-1 bg-white/5 rounded-lg text-[10px] font-bold">
                <button
                  type="button"
                  onClick={() => setSelectedChannel('ALL')}
                  className={`py-1 rounded text-center transition-all cursor-pointer font-bold ${
                    selectedChannel === 'ALL' ? 'bg-amber-500 text-white shadow-gold-sm' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  Tất cả
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedChannel('TELEGRAM')}
                  className={`py-1 rounded text-center transition-all cursor-pointer ${
                    selectedChannel === 'TELEGRAM' ? 'bg-sky-500 text-white shadow-xs' : 'text-slate-500 hover:text-slate-200'
                  }`}
                >
                  ✈️ Tele
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedChannel('ZALO')}
                  className={`py-1 rounded text-center transition-all cursor-pointer ${
                    selectedChannel === 'ZALO' ? 'bg-emerald-600 text-white shadow-xs' : 'text-slate-500 hover:text-slate-200'
                  }`}
                >
                  💬 Zalo
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedChannel('FACEBOOK')}
                  className={`py-1 rounded text-center transition-all cursor-pointer ${
                    selectedChannel === 'FACEBOOK' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-500 hover:text-slate-200'
                  }`}
                >
                  🔵 FB
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedChannel('TIKTOK')}
                  className={`py-1 rounded text-center transition-all cursor-pointer ${
                    selectedChannel === 'TIKTOK' ? 'bg-neutral-900 text-pink-400 shadow-xs' : 'text-slate-500 hover:text-slate-200'
                  }`}
                >
                  🎵 TikTok
                </button>
              </div>

              <select
                value={selectedDeptId}
                onChange={(e) => setSelectedDeptId(e.target.value)}
                className="w-full px-2.5 py-1.5 rounded-lg border border-white/15 text-[11px] font-semibold text-white bg-[#0D121F] focus:outline-none focus:border-amber-500"
              >
                <option value="ALL">🏢 Tất cả phòng ban</option>
                {departments.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Conversation list items */}
            <div className="flex-1 overflow-y-auto divide-y divide-white/5">
              {conversations.length === 0 ? (
                <div className="p-6 text-center text-slate-400 text-xs">
                  Không tìm thấy cuộc trò chuyện nào. Bấm nút <strong>&quot;Nạp 3 Tài Khoản&quot;</strong> ở trên để tạo ngay!
                </div>
              ) : (
                conversations.map((c) => {
                  const isSelected = selectedConv?.id === c.id;
                  return (
                    <div
                      key={c.id}
                      onClick={() => setSelectedConv(c)}
                      className={`p-3 cursor-pointer transition-colors ${
                        isSelected ? 'bg-amber-500/15 border-l-4 border-amber-500' : 'hover:bg-white/[0.03]'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2">
                          {c.customer_avatar ? (
                            <img
                              src={c.customer_avatar}
                              alt={c.customer_name}
                              className="w-7 h-7 rounded-full object-cover border border-white/10 flex-shrink-0"
                              onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                            />
                          ) : (
                            <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600 text-white text-[10px] font-bold flex items-center justify-center flex-shrink-0">
                              {(c.customer_name || 'K').charAt(0)}
                            </div>
                          )}
                          <span className="text-xs font-bold text-white truncate max-w-[100px]">
                            {c.customer_name}
                          </span>
                        </div>
                        <span className="text-[10px] text-slate-400">
                          {c.last_message_at
                            ? new Date(c.last_message_at).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
                            : ''}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 mb-1.5">
                        {renderChannelBadge(c.channel)}
                        <span className="text-[10px] text-blue-600 font-semibold truncate">
                          {c.interested_project}
                        </span>
                      </div>

                      <p className="text-[11px] text-slate-500 truncate mb-1.5">
                        {renderMessageContent(c.last_message || 'Chưa có tin nhắn')}
                      </p>

                      <div className="flex items-center justify-between">
                        <span
                          className="px-2 py-0.5 rounded text-[10px] font-semibold text-white"
                          style={{ backgroundColor: c.department_color || '#3b82f6' }}
                        >
                          {c.department_name}
                        </span>

                        <span className="text-[10px] font-bold text-slate-500">
                          {c.is_bot_handling ? '🤖 Bot' : '👤 Sale'}
                        </span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Center: Chat Window */}
          <div className="col-span-12 md:col-span-8 lg:col-span-6 card-dark border border-white/5 shadow-dark flex flex-col overflow-hidden">
            {selectedConv ? (
              <>
                {/* Chat Top Bar */}
                <div className="p-3.5 border-b border-white/10 flex items-center justify-between bg-[#0D121F]">
                  <div className="flex items-center gap-3">
                    {selectedConv.customer_avatar ? (
                      <img
                        src={selectedConv.customer_avatar}
                        alt={selectedConv.customer_name}
                        className="w-10 h-10 rounded-full object-cover border-2 border-blue-100 shadow-xs relative"
                        onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-bold text-sm flex items-center justify-center relative shadow-xs">
                        {(selectedConv.customer_name || 'K').charAt(0)}
                        <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-white bg-emerald-500" />
                      </div>
                    )}
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-white">{selectedConv.customer_name}</span>
                        {renderChannelBadge(selectedConv.channel)}
                        <span
                          className="px-2 py-0.5 rounded text-[10px] font-semibold text-white"
                          style={{ backgroundColor: selectedConv.department_color }}
                        >
                          {selectedConv.department_name}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5">
                        Dự án: <span className="font-semibold text-slate-300">{selectedConv.interested_project}</span> • SĐT:{' '}
                        <span className="font-semibold text-slate-300">{selectedConv.customer_phone || 'Chưa có SĐT'}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Messages Feed */}
                <div className="flex-1 p-4 overflow-y-auto space-y-3.5 bg-[#070A12]">
                  {messages.map((m) => {
                    const isCust = m.sender_type === 'CUSTOMER';
                    const isBot = m.sender_type === 'BOT';

                    return (
                      <div key={m.id} className={`flex flex-col ${isCust ? 'items-start' : 'items-end'}`}>
                        <div
                          className={`max-w-[85%] p-3.5 rounded-2xl text-xs leading-relaxed whitespace-pre-wrap shadow-xs ${
                            isCust ? 'bg-[#131B2E] text-slate-100 border border-white/15 rounded-2xl rounded-bl-xs shadow-md' : isBot ? 'bg-gradient-to-br from-blue-700 to-indigo-800 text-white border border-blue-400/30 rounded-2xl rounded-br-xs shadow-md' : 'bg-gradient-to-br from-emerald-700 to-teal-800 text-white border border-emerald-400/30 rounded-2xl rounded-br-xs shadow-md'
                          }`}
                        >
                          {isCust ? (
                            <div className="text-[10px] font-bold text-amber-400 mb-1 flex items-center gap-1.5">
                              {renderChannelBadge(selectedConv.channel)}
                              <span>{m.sender_name || selectedConv.customer_name}</span>
                            </div>
                          ) : (
                            <div className="text-[10px] font-bold text-blue-200 mb-1 flex items-center justify-between gap-1">
                              <div className="flex items-center gap-1">
                                {isBot ? <Bot className="w-3 h-3 text-amber-300" /> : <UserIcon className="w-3 h-3 text-emerald-200" />}
                                <span>{isBot ? 'PropAnalytics AI Chatbot BĐS' : m.sender_name}</span>
                              </div>
                              {!isBot && (
                                <span className="text-[9px] px-1.5 py-0.5 rounded bg-black/25 text-emerald-100 font-medium">
                                  ✓ Tương tác 2 chiều
                                </span>
                              )}
                            </div>
                          )}
                          {renderMessageContent(m.content)}
                        </div>
                        <span className="text-[10px] text-slate-400 mt-1 px-1">
                          {new Date(m.created_at).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                    );
                  })}
                  <div ref={messagesEndRef} />
                </div>

                {/* 3 Social Accounts Quick Dispatch Bar */}
                {isAdmin && (
                  <div className="px-3 py-1.5 bg-gradient-to-r from-slate-900 via-neutral-900 to-slate-900 border-t border-slate-700 flex flex-wrap items-center justify-between gap-1 text-white text-[11px]">
                  <div className="flex items-center gap-1 font-semibold text-slate-300">
                    <Sparkles className="w-3 h-3 text-amber-400" />
                    <span>Thử nhanh 3 tài khoản MXH:</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleQuickSendAccount('TIKTOK')}
                      disabled={sending}
                      className="px-2 py-0.5 rounded-md bg-neutral-800 hover:bg-neutral-700 text-pink-300 border border-pink-700/50 font-bold transition-all flex items-center gap-1 cursor-pointer"
                      title="Gửi tin nhắn từ tài khoản TikTok iplok180"
                    >
                      <span>🎵 TikTok iplok180</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleQuickSendAccount('FACEBOOK')}
                      disabled={sending}
                      className="px-2 py-0.5 rounded-md bg-blue-950 hover:bg-blue-900 text-blue-300 border border-blue-700/50 font-bold transition-all flex items-center gap-1 cursor-pointer"
                      title="Gửi tin nhắn từ tài khoản Facebook Lê Hoàng Phúc Lộc"
                    >
                      <span>🔵 FB Phúc Lộc</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleQuickSendAccount('ZALO')}
                      disabled={sending}
                      className="px-2 py-0.5 rounded-md bg-emerald-950 hover:bg-emerald-900 text-emerald-300 border border-emerald-700/50 font-bold transition-all flex items-center gap-1 cursor-pointer"
                      title="Gửi tin nhắn từ tài khoản Zalo Lê Hoàng Phúc Lộc"
                    >
                      <span>💬 Zalo Phúc Lộc</span>
                    </button>
                  </div>
                </div>
                )}

                {/* Quick Suggestion Chips */}
                <div className="px-3 py-1.5 bg-[#0A0E1A] border-t border-white/10 flex items-center gap-1.5 overflow-x-auto text-[11px]">
                  <span className="text-slate-400 font-medium shrink-0">Gợi ý câu hỏi:</span>
                  <button
                    type="button"
                    onClick={() => {
                      setInputMsg('Bảng giá căn hộ 2PN Masteri Centre Point bao nhiêu em?');
                      setSenderRole('CUSTOMER');
                    }}
                    className="px-2.5 py-1 bg-[#131B2E] hover:bg-amber-500/20 text-slate-200 hover:text-amber-300 border border-white/10 rounded-lg shrink-0 transition-all cursor-pointer font-medium"
                  >
                    💬 Hỏi giá Masteri 2PN
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setInputMsg('Anh muốn đăng ký đi xem nhà mẫu Vinhomes cuối tuần này');
                      setSenderRole('CUSTOMER');
                    }}
                    className="px-2.5 py-1 bg-[#131B2E] hover:bg-amber-500/20 text-slate-200 hover:text-amber-300 border border-white/10 rounded-lg shrink-0 transition-all cursor-pointer font-medium"
                  >
                    🏠 Xem nhà mẫu ➔ Chuyển Sale
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setInputMsg('Thủ tục đặt cọc giữ chỗ căn 3PN như thế nào vậy em?');
                      setSenderRole('CUSTOMER');
                    }}
                    className="px-2.5 py-1 bg-[#131B2E] hover:bg-amber-500/20 text-slate-200 hover:text-amber-300 border border-white/10 rounded-lg shrink-0 transition-all cursor-pointer font-medium"
                  >
                    📝 Đặt cọc ➔ Chuyển Kế Toán
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setInputMsg('Chính sách hỗ trợ vay ngân hàng và ân hạn nợ gốc thế nào?');
                      setSenderRole('CUSTOMER');
                    }}
                    className="px-2.5 py-1 bg-[#131B2E] hover:bg-amber-500/20 text-slate-200 hover:text-amber-300 border border-white/10 rounded-lg shrink-0 transition-all cursor-pointer font-medium"
                  >
                    🏦 Vay 0% lãi suất
                  </button>
                </div>

                {/* Sender Role Toggle & Trigger Bot Button */}
                {isAdmin && (
                  <div className="px-3 py-2 bg-[#0D121F] border-t border-white/10 flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-[11px]">
                      <span className="text-slate-400 font-medium">Vai trò:</span>
                      <button
                        type="button"
                        onClick={() => setSenderRole('CUSTOMER')}
                        className={`px-2 py-1 rounded-md font-bold flex items-center gap-1 transition-all cursor-pointer ${
                          senderRole === 'CUSTOMER' ? 'bg-amber-500 text-white font-bold shadow-gold-sm' : 'bg-[#131B2E] text-slate-300 hover:text-white border border-white/10'
                        }`}
                      >
                        <Bot className="w-3 h-3 text-amber-300" />
                        <span>Khách hỏi (Bot AI tự trả lời)</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setSenderRole('STAFF')}
                        className={`px-2 py-1 rounded-md font-bold flex items-center gap-1 transition-all cursor-pointer ${
                          senderRole === 'STAFF' ? 'bg-emerald-600 text-white font-bold shadow-sm' : 'bg-[#131B2E] text-slate-300 hover:text-white border border-white/10'
                        }`}
                      >
                        <UserIcon className="w-3 h-3" />
                        <span>Nhân viên Sale</span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={handleTriggerBot}
                      disabled={triggeringBot}
                      className="px-2.5 py-1 bg-amber-500 hover:bg-amber-600 text-white text-[11px] font-bold rounded-md flex items-center gap-1 shadow-xs transition-all cursor-pointer"
                      title="Kích hoạt Bot AI trả lời tin nhắn gần nhất"
                    >
                      <Zap className="w-3 h-3 fill-current" />
                      <span>{triggeringBot ? 'Đang trả lời...' : 'Kích hoạt Bot trả lời ngay'}</span>
                    </button>
                  </div>
                )}

                {/* Send Box */}
                <form onSubmit={handleSendMessage} className="p-3 bg-[#0D121F] border-t border-white/10 flex items-center gap-2">
                  <input
                    type="text"
                    placeholder={!isAdmin || senderRole === "CUSTOMER" ? `Nhập câu hỏi bạn cần tư vấn về ${selectedConv.interested_project || "dự án"} (bảng giá, tiến độ, xem nhà mẫu)...` : "Nhập tin nhắn nhân viên tư vấn phản hồi khách..."}
                    value={inputMsg}
                    onChange={(e) => setInputMsg(e.target.value)}
                    className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#070A12] border border-white/15 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-all font-medium"
                  />
                  <button
                    type="submit"
                    disabled={sending || !inputMsg.trim()}
                    className="px-5 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 shadow-gold-sm transition-all cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Gửi</span>
                  </button>
                </form>
              </>
            ) : (
              <div className="h-full flex items-center justify-center text-slate-400 text-xs">
                Chọn một khách hàng bên trái để xem cuộc trò chuyện
              </div>
            )}
          </div>

          {/* Right: Lead Card & Department Transfer */}
          <div className="hidden lg:flex lg:col-span-3 card-dark border border-white/5 shadow-dark flex-col p-4 space-y-5 overflow-y-auto">
            {selectedConv && (
              <>
                <div>
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2.5">
                    Hồ Sơ Khách Hàng BĐS
                  </h3>
                  <div className="p-3.5 bg-[#0A0E1A] rounded-xl space-y-2.5 border border-white/5 text-xs">
                    <div className="flex items-center justify-between">
                      <div className="font-bold text-white text-sm">{selectedConv.customer_name}</div>
                    </div>

                    <div className="flex items-center justify-between pt-1 border-t border-white/10">
                      <span className="text-slate-500">Nguồn MXH:</span>
                      {renderChannelBadge(selectedConv.channel)}
                    </div>

                    <div className="flex items-center gap-2 text-slate-600">
                      <Home className="w-3.5 h-3.5 text-blue-600" />
                      <span>{selectedConv.interested_project}</span>
                    </div>

                    <div className="flex items-center gap-2 text-slate-600">
                      <Phone className="w-3.5 h-3.5 text-slate-400" />
                      <span>{selectedConv.customer_phone || 'Chưa cung cấp SĐT'}</span>
                    </div>

                    <div className="pt-2 border-t border-white/10 flex items-center justify-between">
                      <span className="text-slate-400">Trạng thái Lead:</span>
                      <span className="font-bold text-emerald-600">{selectedConv.lead_status}</span>
                    </div>
                  </div>
                </div>

                {/* Transfer department */}
                {isAdmin ? (
                  <div>
                    <div className="flex items-center gap-1.5 mb-2 text-xs font-bold text-slate-300">
                    <ArrowRightLeft className="w-3.5 h-3.5 text-blue-600" />
                    <span>Chuyển Sang Phòng Ban Chuyên Trách</span>
                  </div>
                  <div className="space-y-1.5">
                    {departments.map((d) => (
                      <button
                        key={d.id}
                        onClick={() => handleAssignDept(d.id)}
                        className={`w-full p-2.5 rounded-xl border text-left text-xs font-semibold flex items-center justify-between transition-all cursor-pointer ${
                          selectedConv.department_id === d.id
                            ? 'border-blue-600 bg-blue-50 text-blue-700'
                            : 'border-white/10 hover:border-slate-300 text-slate-300'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: d.color }} />
                          <span>{d.name}</span>
                        </div>
                        {selectedConv.department_id === d.id && (
                          <span className="text-[10px] text-blue-600 font-bold">Phụ trách</span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
                ) : (
                  <div className="p-3.5 bg-[#0A0E1A] rounded-xl border border-white/5 space-y-2.5">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-amber-400">
                      <ShieldCheck className="w-4 h-4" />
                      <span>Phòng Ban Chuyên Trách Hỗ Trợ</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-white">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: selectedConv.department_color || '#f59e0b' }} />
                      <span>{selectedConv.department_name}</span>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-relaxed pt-1.5 border-t border-white/5">
                      Câu hỏi của Quý khách được AI tự động tiếp nhận và chuyển giao chuyên viên tư vấn phụ trách 24/7.
                    </p>
                  </div>
                )}

                <div className="p-3 bg-blue-50 rounded-xl border border-blue-100 text-[11px] text-blue-900 leading-relaxed">
                  💡 <strong>Cơ chế tự động hóa:</strong> Khi khách hàng hỏi <em>&quot;xem nhà&quot;</em> hoặc <em>&quot;nhà mẫu&quot;</em>, Bot sẽ tự động chuyển lead sang <strong>Phòng Sale</strong>. Khi hỏi <em>&quot;đặt cọc&quot;</em>, Bot chuyển ngay sang <strong>Phòng Kế Toán</strong>!
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: RULES CONFIG & SANDBOX */}
      {activeTab === 'rules' && (
        <div className="space-y-6">
          {/* Live Sandbox */}
          <div className="bg-slate-900 rounded-2xl p-6 text-white border border-slate-800 shadow-lg">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-4 h-4 text-amber-400 fill-amber-400" />
              <h2 className="text-sm font-bold text-white uppercase tracking-wider">Hộp Thử Nghiệm Từ Khóa BĐS (Sandbox)</h2>
            </div>
            <p className="text-xs text-slate-300 mb-4">
              Gõ câu hỏi bất kỳ về Bất Động Sản (giá bán, vị trí, sổ hồng, đặt cọc...) để kiểm tra phản hồi tức thì của Bot:
            </p>

            <form onSubmit={handleRunSandbox} className="flex gap-2">
              <input
                type="text"
                value={testKeywordInput}
                onChange={(e) => setTestKeywordInput(e.target.value)}
                placeholder="Nhập câu hỏi test, vd: Bảng giá căn 2PN Vinhomes bao nhiêu em?"
                className="flex-1 px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-xs text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <button
                type="submit"
                className="px-5 py-2.5 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-white font-bold shadow-gold-sm rounded-xl text-xs flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Kiểm Tra Bot</span>
              </button>
            </form>

            {testResult && (
              <div className="mt-4 p-4 rounded-xl bg-white/5 border border-white/10 text-xs space-y-2">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-slate-300">Kết quả khớp:</span>
                  {testResult.matched ? (
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold text-[11px]">
                      ✓ Khớp từ khóa: &quot;{testResult.keyword}&quot; ➔ Tự động chuyển: {testResult.target_department}
                    </span>
                  ) : (
                    <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-bold text-[11px]">
                      Dùng câu trả lời tiếp nhận chung
                    </span>
                  )}
                </div>
                <div className="p-3 bg-black/40 rounded-lg text-slate-200 whitespace-pre-wrap leading-relaxed">
                  {testResult.response_text}
                </div>
              </div>
            )}
          </div>

          {/* Add Rule Form */}
          <div className="bg-white p-6 rounded-2xl border border-white/10 shadow-xs">
            <h2 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
              <Plus className="w-4 h-4 text-blue-600" />
              <span>Thêm Quy Tắc Trả Lời Tự Động Mới Cho BĐS</span>
            </h2>
            <form onSubmit={handleCreateRule} className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Từ khóa (Keyword)</label>
                <input
                  type="text"
                  required
                  placeholder="vd: chiết khấu, sổ hồng, sang tên..."
                  value={newKeyword}
                  onChange={(e) => setNewKeyword(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-white/10 text-xs text-slate-200"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Dự án áp dụng</label>
                <select
                  value={newProject}
                  onChange={(e) => setNewProject(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-white/10 text-xs text-slate-200 bg-white"
                >
                  <option value="Chung">Tất cả dự án (Chung)</option>
                  <option value="Vinhomes Grand Park">Vinhomes Grand Park</option>
                  <option value="Masteri Centre Point">Masteri Centre Point</option>
                  <option value="The Global City">The Global City</option>
                  <option value="Đất nền Long Thành">Đất nền Long Thành</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Phòng ban tiếp nhận (Tự chuyển)</label>
                <select
                  value={newTargetDept}
                  onChange={(e) => setNewTargetDept(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-white/10 text-xs text-slate-200 bg-white"
                >
                  <option value="CONSULTATION">Phòng Tư Vấn AI BĐS</option>
                  <option value="SALES">Phòng Môi Giới & Sale</option>
                  <option value="ACCOUNTING">Phòng Kế Toán Giao Dịch</option>
                  <option value="DIRECTOR">Phòng Giám Đốc</option>
                </select>
              </div>

              <div className="md:col-span-3">
                <label className="block text-xs font-semibold text-slate-300 mb-1">Câu trả lời tự động của AI</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Nhập nội dung câu trả lời của AI khi khách hỏi từ khóa này..."
                  value={newResponse}
                  onChange={(e) => setNewResponse(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-white/10 text-xs text-slate-200"
                />
              </div>

              <div className="md:col-span-3 flex justify-end">
                <button
                  type="submit"
                  disabled={savingRule}
                  className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl text-xs flex items-center gap-2 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{savingRule ? 'Đang lưu...' : 'Lưu Quy Tắc AI'}</span>
                </button>
              </div>
            </form>
          </div>

          {/* Rules List */}
          <div className="card-dark border border-white/5 shadow-dark overflow-hidden">
            <div className="p-4 border-b border-white/5 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-white">Danh Sách Quy Tắc Phản Hồi Tự Động ({rules.length})</h3>
                <p className="text-xs text-slate-400">Các kịch bản AI tự động quét và phân luồng</p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#0A0E1A] text-slate-500 border-b border-white/10 font-bold">
                  <tr>
                    <th className="p-3">Từ khóa</th>
                    <th className="p-3">Dự án</th>
                    <th className="p-3">Phòng ban đích</th>
                    <th className="p-3">Nội dung phản hồi AI</th>
                    <th className="p-3 text-center">Lượt kích hoạt</th>
                    <th className="p-3 text-right">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {rules.map((r) => (
                    <tr key={r.id} className="hover:bg-[#0A0E1A]/80">
                      <td className="p-3 font-bold text-blue-600">{r.keyword}</td>
                      <td className="p-3 text-slate-600">{r.related_project || 'Chung'}</td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-white/5 text-slate-200">
                          {r.target_department}
                        </span>
                      </td>
                      <td className="p-3 text-slate-600 max-w-xs truncate">{r.response_text}</td>
                      <td className="p-3 text-center font-bold text-slate-200">{r.trigger_count}</td>
                      <td className="p-3 text-right">
                        <button
                          onClick={() => handleDeleteRule(r.id)}
                          className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: STATS & DEPARTMENTS OVERVIEW */}
      {activeTab === 'stats' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Leads by Social Channel */}
          <div className="card-dark rounded-2xl p-6 border border-white/10 border border-white/10 shadow-xs">
            <h2 className="text-sm font-bold text-white mb-1 flex items-center gap-2">
              <Share2 className="w-4 h-4 text-emerald-600" />
              <span>Phân Bổ Lead Theo Kênh MXH</span>
            </h2>
            <p className="text-xs text-slate-400 mb-4">Số lượng người hỏi mua từ 3 kênh mạng xã hội</p>
            <div className="space-y-3">
              {(overview?.leads_by_channel || [
                { channel: 'TIKTOK', count: 1 },
                { channel: 'FACEBOOK', count: 1 },
                { channel: 'ZALO', count: 2 },
              ]).map((item: any) => (
                <div key={item.channel} className="p-3 bg-[#0A0E1A] rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {renderChannelBadge(item.channel)}
                    <span className="font-bold text-slate-200 text-xs">Kênh {item.channel}</span>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700 font-extrabold text-xs">
                    {item.count} khách
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Leads by project */}
          <div className="card-dark rounded-2xl p-6 border border-white/10 border border-white/10 shadow-xs">
            <h2 className="text-sm font-bold text-white mb-1 flex items-center gap-2">
              <Home className="w-4 h-4 text-blue-600" />
              <span>Phân Bổ Khách Hàng Theo Dự Án</span>
            </h2>
            <p className="text-xs text-slate-400 mb-4">Số lượng người hỏi mua theo từng dự án</p>
            <div className="space-y-3">
              {(overview?.leads_by_project || []).map((item: any) => (
                <div key={item.project} className="p-3 bg-[#0A0E1A] rounded-xl flex items-center justify-between">
                  <div className="font-bold text-slate-200 text-xs">{item.project}</div>
                  <span className="px-2.5 py-1 rounded-full bg-blue-100 text-blue-700 font-extrabold text-xs">
                    {item.count} khách quan tâm
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Department Breakdown */}
          <div className="card-dark rounded-2xl p-6 border border-white/10 border border-white/10 shadow-xs">
            <h2 className="text-sm font-bold text-white mb-1 flex items-center gap-2">
              <Building2 className="w-4 h-4 text-purple-600" />
              <span>Cơ Cấu Điều Phối 5 Phòng Ban BĐS</span>
            </h2>
            <p className="text-xs text-slate-400 mb-4">Mô hình AI điều phối tin nhắn về phòng ban</p>
            <div className="space-y-3">
              {departments.map((dept) => (
                <div key={dept.id} className="p-3.5 rounded-xl border border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: dept.color }} />
                    <div>
                      <div className="font-bold text-slate-200 text-xs">{dept.name}</div>
                      <div className="text-[11px] text-slate-400">{dept.description}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-bold text-slate-200">{dept.active_leads} leads</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: REAL ZALO OA WEBHOOK & 2-WAY INTEGRATION */}
      {activeTab === 'webhook' && (
        <div className="space-y-6">
          {/* Architectural Diagram Card */}
          <div className="bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 rounded-2xl p-6 text-white border border-emerald-800/40 shadow-xl">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-6">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold backdrop-blur-xs mb-2 border border-emerald-400/20">
                  <Radio className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                  <span>Kiến Trúc Tương Tác 2 Chiều Thời Gian Thực (Zalo OA ⇄ Web)</span>
                </div>
                <h2 className="text-xl font-bold tracking-tight">Cầu Nối Zalo Thật & Web PropAnalytics</h2>
                <p className="text-xs text-slate-300 mt-1 max-w-2xl leading-relaxed">
                  Nhắn tin từ Zalo cá nhân ➔ Webhook nhận dữ liệu ➔ AI trả lời & phân luồng ➔ WebSocket đẩy tin tức thì lên Web ➔ Nhân viên Sale phản hồi từ Web đẩy thẳng về ứng dụng Zalo người gửi.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border ${
                  wsConnected
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                    : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                }`}>
                  <Wifi className="w-4 h-4" />
                  <span>WebSocket: {wsConnected ? 'ĐANG KẾT NỐI (LIVE)' : 'ĐANG KẾT NỐI LẠI...'}</span>
                </span>
              </div>
            </div>

            {/* TELEGRAM 2-WAY LIVE BANNER */}
            <div className="bg-gradient-to-r from-sky-600 to-blue-600 rounded-xl p-4 text-white shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border border-sky-400/30">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-md bg-white/20 text-[10px] font-extrabold tracking-wider uppercase">Kênh 2 Chiều Điện Thoại Thật</span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-300">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    Đã Kích Hoạt 100%
                  </span>
                </div>
                <h4 className="text-base font-bold flex items-center gap-2">
                  <span>✈️ Telegram Bot:</span>
                  <span className="underline decoration-sky-300">@phucloc_bds_bot</span>
                  <span className="text-xs font-normal text-sky-100">(BDS Phúc Lộc AI)</span>
                </h4>
                <p className="text-xs text-sky-100 leading-relaxed">
                  Lấy điện thoại mở app Telegram nhắn cho bot ➔ <strong>Bot AI tự trả lời & điện thoại rung chuông tức thì</strong> ➔ Màn hình web tự động nhảy tin nhắn!
                </p>
              </div>

              <a
                href="https://t.me/phucloc_bds_bot"
                target="_blank"
                rel="noreferrer"
                className="shrink-0 px-4 py-2.5 bg-white hover:bg-sky-50 text-sky-800 font-extrabold rounded-xl text-xs flex items-center gap-2 shadow-md transition-all cursor-pointer"
              >
                <span>💬 Mở Chat Telegram (@phucloc_bds_bot)</span>
                <span>↗</span>
              </a>
            </div>

            {/* Visual Step-by-Step Pipeline */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3 text-xs">
              <div className="bg-white/5 border border-white/10 rounded-xl p-3.5 flex flex-col justify-between">
                <div className="font-bold text-emerald-400 mb-1 flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-full bg-emerald-500/30 flex items-center justify-center text-[10px]">1</span>
                  <span>Khách Nhắn Zalo</span>
                </div>
                <p className="text-[11px] text-slate-300">
                  Người dùng hoặc Giảng viên dùng app Zalo nhắn vào Zalo Official Account BĐS.
                </p>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-xl p-3.5 flex flex-col justify-between">
                <div className="font-bold text-blue-400 mb-1 flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-full bg-blue-500/30 flex items-center justify-center text-[10px]">2</span>
                  <span>Ngrok / Webhook</span>
                </div>
                <p className="text-[11px] text-slate-300">
                  Zalo Developers bắn dữ liệu JSON qua đường hầm Ngrok về API Webhook của backend.
                </p>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-xl p-3.5 flex flex-col justify-between">
                <div className="font-bold text-purple-400 mb-1 flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-full bg-purple-500/30 flex items-center justify-center text-[10px]">3</span>
                  <span>AI & Phân Luồng</span>
                </div>
                <p className="text-[11px] text-slate-300">
                  Backend tra cứu bảng giá, lưu tin nhắn, AI tạo câu trả lời & tự động phân chia phòng ban.
                </p>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-xl p-3.5 flex flex-col justify-between">
                <div className="font-bold text-amber-400 mb-1 flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-full bg-amber-500/30 flex items-center justify-center text-[10px]">4</span>
                  <span>WebSocket Lên Web</span>
                </div>
                <p className="text-[11px] text-slate-300">
                  Bắn sự kiện qua WebSocket ➔ Khung chat trên web tự động nhảy tin mới ngay lập tức (không cần F5).
                </p>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-xl p-3.5 flex flex-col justify-between">
                <div className="font-bold text-teal-400 mb-1 flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-full bg-teal-500/30 flex items-center justify-center text-[10px]">5</span>
                  <span>2 Chiều: Web ➔ Zalo</span>
                </div>
                <p className="text-[11px] text-slate-300">
                  Sale gõ phản hồi từ web ➔ Backend gọi Open API Zalo CS đẩy tin nhắn xuống Zalo người gửi.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left: Configuration Form */}
            <div className="lg:col-span-7 card-dark rounded-2xl p-6 border border-white/10 border border-white/10 shadow-xs space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-white/5">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 bg-emerald-50 text-emerald-600 rounded-xl">
                    <Sliders className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">Cấu Hình Cầu Nối Webhook & Zalo Developers</h3>
                    <p className="text-xs text-slate-400">Thiết lập token và URL công khai để nhận tin nhắn Zalo thật</p>
                  </div>
                </div>

                <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                  zaloConfig?.is_token_configured
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-amber-100 text-amber-700'
                }`}>
                  {zaloConfig?.is_token_configured ? '✓ Đã cài Token Zalo' : 'Chưa cài Token'}
                </span>
              </div>

              {/* Ngrok / Webhook URL Display */}
              <div className="p-4 rounded-xl bg-slate-900 text-white space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
                  <span>Đường dẫn Webhook Zalo khai báo lên Zalo Developers:</span>
                  <span className="text-[10px] text-emerald-400 font-mono">POST & GET</span>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    readOnly
                    value={zaloConfig?.webhook_url || `${window.location.protocol}//${window.location.hostname}:8000/api/zalo/webhook`}
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg font-mono text-xs text-emerald-300 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleCopyWebhookUrl}
                    className="px-3 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold flex items-center gap-1 shrink-0 transition-colors cursor-pointer"
                  >
                    {copiedWebhook ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedWebhook ? 'Đã copy' : 'Copy'}</span>
                  </button>
                </div>
                <div className="text-[11px] text-slate-400 flex items-center gap-1.5 pt-1">
                  <span>💡 Hướng dẫn bật Ngrok:</span>
                  <code className="px-2 py-0.5 bg-black/40 text-amber-300 rounded font-mono text-[10px]">ngrok http 8000</code>
                  <span>rồi dán link HTTPS vào ô bên dưới.</span>
                </div>
              </div>

              {/* Form Input Credentials */}
              <form onSubmit={handleSaveConfig} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Đường hầm Ngrok / Cloudflare Tunnel URL (Public HTTPS)
                  </label>
                  <input
                    type="url"
                    placeholder="https://abc-123.ngrok-free.app"
                    value={configNgrokUrl}
                    onChange={(e) => setConfigNgrokUrl(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-white/10 text-xs text-slate-200 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Zalo OA ID
                    </label>
                    <input
                      type="text"
                      placeholder="Ví dụ: 123456789012345"
                      value={configOaId}
                      onChange={(e) => setConfigOaId(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-white/10 text-xs text-slate-200 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Zalo App ID
                    </label>
                    <input
                      type="text"
                      placeholder="Ví dụ: 9876543210"
                      value={configAppId}
                      onChange={(e) => setConfigAppId(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-white/10 text-xs text-slate-200 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Zalo OA Access Token (v3.0)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Dán mã Access Token từ developers.zalo.me..."
                    value={configOaToken}
                    onChange={(e) => setConfigOaToken(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-white/10 text-xs text-slate-200 font-mono focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Zalo App Secret Key (Tùy chọn)
                  </label>
                  <input
                    type="password"
                    placeholder="Khóa bí mật của App Zalo..."
                    value={configAppSecret}
                    onChange={(e) => setConfigAppSecret(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-white/10 text-xs text-slate-200 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>

                <div className="pt-2 flex items-center justify-between">
                  <div className="text-[11px] text-slate-400">
                    * Cấu hình lưu trực tiếp vào Backend để gọi Open API Zalo CSKH.
                  </div>
                  <button
                    type="submit"
                    disabled={savingConfig}
                    className="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 shadow-md shadow-emerald-600/20 transition-all cursor-pointer"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>{savingConfig ? 'Đang lưu...' : 'Lưu Cấu Hình Zalo OA'}</span>
                  </button>
                </div>
              </form>
            </div>

            {/* Right: Live Webhook Testing & Quick Demo */}
            <div className="lg:col-span-5 space-y-4">
              <div className="card-dark rounded-2xl p-6 border border-white/10 border border-white/10 shadow-xs space-y-4">
                <div className="flex items-center gap-2.5 pb-3 border-b border-white/5">
                  <div className="p-2 bg-amber-50 text-amber-600 rounded-xl">
                    <Zap className="w-5 h-5 fill-current" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">Bắn Tin Thử Nghiệm Qua Webhook</h3>
                    <p className="text-xs text-slate-400">Mô phỏng chính xác gói tin Zalo OA gửi về Webhook</p>
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  Công cụ này mô phỏng sự kiện <code className="px-1.5 py-0.5 bg-white/5 rounded text-emerald-700 font-mono text-[11px]">user_send_text</code> từ Zalo để bạn có thể biểu diễn tính năng tự động nhảy tin nhắn và phản hồi 2 chiều cho Giảng viên ngay trên máy:
                </p>

                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-slate-300">Nội dung tin nhắn khách hỏi:</label>
                  <textarea
                    rows={3}
                    value={testWebhookMsg}
                    onChange={(e) => setTestWebhookMsg(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-white/10 text-xs text-slate-200 focus:ring-2 focus:ring-amber-500 focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5 text-[11px] text-slate-500">
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span>Người gửi: <strong>Lê Hoàng Phúc Lộc (0346611687)</strong></span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span>Kênh: <strong>Zalo OA BĐS</strong></span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                    <span>Cơ chế: <strong>Bắn sự kiện WebSocket real-time</strong></span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleTestWebhookDispatch}
                  disabled={dispatchingTest}
                  className="w-full py-2.5 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-amber-500/30 transition-all cursor-pointer"
                >
                  <Zap className="w-4 h-4 fill-current" />
                  <span>{dispatchingTest ? 'Đang bắn Webhook...' : '⚡ Bắn Tin Zalo Thử Nghiệm & Nhảy Chat Ngay'}</span>
                </button>
              </div>

              {/* Instructions Guide Card */}
              <div className="bg-[#0A0E1A] rounded-2xl p-5 border border-white/10 space-y-3 text-xs">
                <div className="font-bold text-slate-200 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Các bước thiết lập trên Zalo Developers:</span>
                </div>
                <ol className="list-decimal pl-4 space-y-2 text-slate-600 leading-relaxed text-[11px]">
                  <li>Truy cập <a href="https://developers.zalo.me" target="_blank" rel="noreferrer" className="text-blue-600 underline font-semibold">developers.zalo.me</a> ➔ Đăng ký ứng dụng liên kết OA.</li>
                  <li>Vào mục <strong>Official Account</strong> ➔ Cấp quyền <code className="px-1 py-0.5 bg-white border rounded text-slate-300">oa.message.cs</code> (Chat CSKH).</li>
                  <li>Vào mục <strong>Webhook</strong> ➔ Bật sự kiện <code className="px-1 py-0.5 bg-white border rounded text-slate-300">user_send_text</code>.</li>
                  <li>Dán URL Webhook của bạn (qua Ngrok) vào ô Webhook URL trên trang Zalo Developers và bấm <strong>Lưu</strong>.</li>
                </ol>
              </div>
            </div>
          </div>

          {/* SECTION FACEBOOK MESSENGER 2-WAY INTEGRATION */}
          <div className="card-dark rounded-2xl p-6 border border-white/10 border border-blue-200 shadow-sm space-y-5">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-blue-100">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">
                  <span className="text-xl">🔵</span>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold text-white">Kết Nối 2 Chiều Facebook Messenger</h3>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      fbConfig?.is_token_configured ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'
                    }`}>
                      {fbConfig?.is_token_configured ? '✓ Đã gắn Page Token' : 'Sẵn Sàng Nhận Webhook'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500">Khách chat trên Fanpage Facebook ➔ AI trả lời ➔ Tin nhắn hiển thị trên Web ➔ Sale chat trực tiếp</p>
                </div>
              </div>

              <a
                href="https://developers.facebook.com/apps"
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold rounded-xl text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>Mở Meta for Developers</span>
                <span>↗</span>
              </a>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left: Webhook Credentials & Token Form */}
              <div className="lg:col-span-7 space-y-4">
                <div className="p-4 rounded-xl bg-slate-900 text-white space-y-3">
                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold text-slate-300 mb-1">
                      <span>Callback URL (Dán vào Webhook Messenger của Meta):</span>
                      <span className="text-[10px] text-blue-400 font-mono">GET & POST</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        readOnly
                        value={fbConfig?.webhook_url || `${window.location.protocol}//${window.location.hostname}:8000/api/facebook/webhook`}
                        className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg font-mono text-xs text-blue-300 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={handleCopyFbUrl}
                        className="px-3 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold flex items-center gap-1 shrink-0 cursor-pointer"
                      >
                        {copiedFbUrl ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedFbUrl ? 'Đã copy' : 'Copy'}</span>
                      </button>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold text-slate-300 mb-1">
                      <span>Mã xác minh (Verify Token):</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        readOnly
                        value={fbConfig?.verify_token || 'propanalytics_fb_verify_token_2026'}
                        className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg font-mono text-xs text-amber-300 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={handleCopyFbToken}
                        className="px-3 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg text-xs font-bold flex items-center gap-1 shrink-0 cursor-pointer"
                      >
                        {copiedFbToken ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedFbToken ? 'Đã copy' : 'Copy'}</span>
                      </button>
                    </div>
                  </div>
                </div>

                <form onSubmit={handleSaveFbConfig} className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Facebook Page Access Token (Mã truy cập Trang)
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Dán mã Page Access Token từ Meta for Developers..."
                      value={fbPageToken}
                      onChange={(e) => setFbPageToken(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-white/10 text-xs text-slate-200 font-mono focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-slate-400">* Token dùng để đẩy câu trả lời của Sale về Facebook Messenger</span>
                    <button
                      type="submit"
                      disabled={savingFbConfig}
                      className="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 shadow-md shadow-blue-600/20 transition-all cursor-pointer"
                    >
                      <ShieldCheck className="w-4 h-4" />
                      <span>{savingFbConfig ? 'Đang lưu...' : 'Lưu Page Token Facebook'}</span>
                    </button>
                  </div>
                </form>
              </div>

              {/* Right: Test Dispatch & Guide */}
              <div className="lg:col-span-5 space-y-4">
                <div className="p-4 bg-blue-50/60 rounded-xl border border-blue-200/80 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-blue-900">
                    <Zap className="w-4 h-4 text-blue-600 fill-current" />
                    <span>Bắn Tin Facebook Thử Nghiệm Ngay</span>
                  </div>
                  <textarea
                    rows={2}
                    value={testFbMsg}
                    onChange={(e) => setTestFbMsg(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-blue-200 text-xs text-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button
                    type="button"
                    onClick={handleTestFacebookDispatch}
                    disabled={dispatchingFb}
                    className="w-full py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold rounded-lg text-xs flex items-center justify-center gap-1.5 shadow-sm transition-all cursor-pointer"
                  >
                    <Zap className="w-3.5 h-3.5 fill-current" />
                    <span>{dispatchingFb ? 'Đang bắn Webhook...' : '⚡ Bắn Tin Facebook & Nhảy Chat Ngay'}</span>
                  </button>
                </div>

                <div className="bg-[#0A0E1A] rounded-xl p-4 border border-white/10 space-y-2 text-xs">
                  <div className="font-bold text-slate-200 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                    <span>3 Bước Thiết Lập Meta for Developers:</span>
                  </div>
                  <ol className="list-decimal pl-4 space-y-1.5 text-slate-600 text-[11px] leading-relaxed">
                    <li>Vào <a href="https://developers.facebook.com" target="_blank" rel="noreferrer" className="text-blue-600 underline font-semibold">developers.facebook.com</a> ➔ Tạo App (loại Doanh nghiệp/Khác).</li>
                    <li>Thêm sản phẩm <strong>Messenger</strong> ➔ Thiết lập Webhook.</li>
                    <li>Dán <strong>Callback URL</strong> & <strong>Verify Token</strong> ở trên ➔ Bấm <em>Xác minh và lưu</em> ➔ Đăng ký trường <code>messages</code>.</li>
                  </ol>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Simulate Customer Asking on Zalo */}
      {showSimModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-white/5">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
                <Zap className="w-5 h-5 fill-current" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Giả Lập Khách Hỏi Mua BĐS (Đa Kênh)</h3>
                <p className="text-xs text-slate-400">Kiểm tra khả năng AI tự động trả lời giá căn hộ & phân luồng</p>
              </div>
            </div>

            <form onSubmit={handleSimulate} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Kênh mạng xã hội</label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSimChannel('TIKTOK');
                      setSimName('iplok180');
                      setSimZaloId('tiktok_iplok180_real');
                      setSimPhone('0346611687');
                      setSimText('Chào em! Mình xem video TikTok về Masteri Centre Point, cho mình hỏi giá căn 2PN và hỗ trợ vay thế nào?');
                    }}
                    className={`py-2 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      simChannel === 'TIKTOK'
                        ? 'border-neutral-900 bg-neutral-900 text-pink-400 shadow-xs'
                        : 'border-white/10 text-slate-600 hover:bg-[#0A0E1A]'
                    }`}
                  >
                    <span>🎵</span>
                    <span>TikTok</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setSimChannel('FACEBOOK');
                      setSimName('Lê Hoàng Phúc Lộc');
                      setSimZaloId('fb_lehoanphucloc_real');
                      setSimPhone('0346611687');
                      setSimText('Em ơi anh thấy bài quảng cáo trên Facebook dự án Vinhomes Grand Park. Gửi bảng giá chi tiết cho em được không?');
                    }}
                    className={`py-2 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      simChannel === 'FACEBOOK'
                        ? 'border-blue-600 bg-blue-600 text-white shadow-xs'
                        : 'border-white/10 text-slate-600 hover:bg-[#0A0E1A]'
                    }`}
                  >
                    <span>🔵</span>
                    <span>Facebook</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setSimChannel('ZALO');
                      setSimName('Lê Hoàng Phúc Lộc');
                      setSimZaloId('zalo_lehoanphucloc_real');
                      setSimPhone('0346611687');
                      setSimText('Chào bạn, mình quan tâm căn hộ The Global City, hướng dẫn mình quy trình đặt cọc giữ chỗ 50 triệu nhé!');
                    }}
                    className={`py-2 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      simChannel === 'ZALO'
                        ? 'border-emerald-600 bg-emerald-600 text-white shadow-xs'
                        : 'border-white/10 text-slate-600 hover:bg-[#0A0E1A]'
                    }`}
                  >
                    <span>💬</span>
                    <span>Zalo OA</span>
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Tên khách hàng</label>
                <input
                  type="text"
                  required
                  value={simName}
                  onChange={(e) => setSimName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-white/10 text-xs text-slate-200"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">ID Tài khoản</label>
                  <input
                    type="text"
                    required
                    value={simZaloId}
                    onChange={(e) => setSimZaloId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-white/10 text-xs text-slate-200"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Số điện thoại</label>
                  <input
                    type="text"
                    value={simPhone}
                    onChange={(e) => setSimPhone(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-white/10 text-xs text-slate-200"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Nội dung tin nhắn khách gửi</label>
                <textarea
                  required
                  rows={3}
                  value={simText}
                  onChange={(e) => setSimText(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-white/10 text-xs text-slate-200"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-white/5">
                <button
                  type="button"
                  onClick={() => setShowSimModal(false)}
                  className="px-3.5 py-2 text-xs font-semibold text-slate-600 hover:bg-white/5 rounded-xl transition-colors cursor-pointer"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  disabled={simLoading}
                  className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-sm transition-colors cursor-pointer"
                >
                  {simLoading ? 'Đang gửi...' : 'Gửi Tin Nhắn Vào Web'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
