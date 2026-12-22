import api from './axiosConfig';

export interface ZaloDepartment {
  id: number;
  name: string;
  type: string;
  color: string;
  description: string;
  active_leads: number;
}

export interface ZaloCustomerItem {
  id: number;
  customer_id?: number;
  customer_name?: string;
  customer_phone?: string;
  customer_zalo_id?: string;
  customer_avatar?: string;
  zalo_id?: string;
  display_name?: string;
  phone?: string;
  channel?: 'TIKTOK' | 'FACEBOOK' | 'ZALO' | string;
  interested_project: string;
  lead_status: string;
  department_id: number;
  department_name: string;
  department_color: string;
  is_bot_handling: boolean;
  last_message: string;
  last_message_at: string;
  unread_count: number;
}

export interface ZaloMessageItem {
  id: number;
  sender_type: 'CUSTOMER' | 'BOT' | 'STAFF';
  sender_name: string;
  content: string;
  created_at: string;
}

export interface ZaloRuleItem {
  id: number;
  keyword: string;
  response_text: string;
  related_project: string;
  target_department: string;
  priority: number;
  trigger_count: number;
  is_active: boolean;
}

export const zaloApi = {
  getOverview: async () => {
    const res = await api.get('/zalo/overview');
    return res.data;
  },

  getConversations: async (departmentId?: number, search?: string, channel?: string): Promise<ZaloCustomerItem[]> => {
    const params: any = {};
    if (departmentId) params.department_id = departmentId;
    if (search) params.search = search;
    if (channel && channel !== 'ALL') params.channel = channel;
    const res = await api.get('/zalo/conversations', { params });
    return res.data;
  },

  getMessages: async (convId: number): Promise<ZaloMessageItem[]> => {
    const res = await api.get(`/zalo/conversations/${convId}/messages`);
    return res.data;
  },

  sendMessage: async (convId: number, content: string, senderType: 'CUSTOMER' | 'STAFF' = 'CUSTOMER'): Promise<any> => {
    const res = await api.post(`/zalo/conversations/${convId}/messages`, {
      content,
      sender_type: senderType,
    });
    return res.data;
  },

  triggerBotReply: async (convId: number): Promise<any> => {
    const res = await api.post(`/zalo/conversations/${convId}/bot-reply`);
    return res.data;
  },

  assignDepartment: async (convId: number, departmentId: number) => {
    const res = await api.patch(`/zalo/conversations/${convId}/assign`, { department_id: departmentId });
    return res.data;
  },

  getRules: async (): Promise<ZaloRuleItem[]> => {
    const res = await api.get('/zalo/rules');
    return res.data;
  },

  createRule: async (rule: Partial<ZaloRuleItem>) => {
    const res = await api.post('/zalo/rules', rule);
    return res.data;
  },

  deleteRule: async (ruleId: number) => {
    const res = await api.delete(`/zalo/rules/${ruleId}`);
    return res.data;
  },

  getDepartments: async (): Promise<ZaloDepartment[]> => {
    const res = await api.get('/zalo/departments');
    return res.data;
  },

  simulateMessage: async (
    zaloId: string,
    name: string,
    message: string,
    channel: string = 'ZALO',
    phone?: string
  ) => {
    const res = await api.post('/zalo/simulate', {
      zalo_id: zaloId,
      display_name: name,
      message,
      channel,
      phone,
    });
    return res.data;
  },

  sync3SocialAccounts: async () => {
    const res = await api.post('/zalo/multichannel/sync-3-accounts');
    return res.data;
  },

  getZaloConfig: async () => {
    const res = await api.get('/zalo/config');
    return res.data;
  },

  updateZaloConfig: async (config: {
    oa_access_token?: string;
    oa_id?: string;
    app_id?: string;
    app_secret?: string;
    webhook_base_url?: string;
  }) => {
    const res = await api.post('/zalo/config', config);
    return res.data;
  },

  testWebhookDispatch: async (message: string, userName?: string, phone?: string) => {
    const res = await api.post('/zalo/webhook/test-dispatch', {
      message,
      user_name: userName,
      phone,
    });
    return res.data;
  },

  getFacebookConfig: async () => {
    const res = await api.get('/facebook/config');
    return res.data;
  },

  updateFacebookConfig: async (config: { page_access_token?: string; verify_token?: string }) => {
    const res = await api.post('/facebook/config', config);
    return res.data;
  },

  testFacebookDispatch: async (message: string, senderName?: string, senderId?: string) => {
    const res = await api.post('/facebook/test-dispatch', {
      message,
      sender_name: senderName,
      sender_id: senderId,
    });
    return res.data;
  },
};
