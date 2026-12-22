import api from './axiosConfig';
import { AuthResponse, User, UserRole } from '../types';

export const authApi = {
  login: async (email: string, password: string): Promise<AuthResponse> => {
    const response = await api.post<AuthResponse>('/auth/login', { email, password });
    return response.data;
  },

  register: async (data: { email: string; password: string; full_name: string; company_name?: string }): Promise<AuthResponse> => {
    const response = await api.post<AuthResponse>('/auth/register', data);
    return response.data;
  },

  getMe: async (): Promise<User> => {
    const response = await api.get<User>('/auth/me');
    return response.data;
  },

  getAllUsers: async (): Promise<User[]> => {
    const response = await api.get<User[]>('/auth/users');
    return response.data;
  },

  resetPassword: async (userId: number, newPassword: string): Promise<{ message: string; new_password: string }> => {
    const response = await api.post(`/auth/users/${userId}/reset-password`, { new_password: newPassword });
    return response.data;
  },

  updateUserRole: async (userId: number, role: UserRole): Promise<User> => {
    const response = await api.put<User>(`/auth/users/${userId}/role`, { role });
    return response.data;
  },

  updateUserStatus: async (userId: number, isActive: boolean): Promise<User> => {
    const response = await api.put<User>(`/auth/users/${userId}/status`, { is_active: isActive });
    return response.data;
  }
};
