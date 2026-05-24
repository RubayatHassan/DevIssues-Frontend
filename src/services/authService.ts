import api from './api';
import { AuthResponse, LoginPayload, SignupPayload, SignupResponse } from '@/types';

export const authService = {
  signup: async (payload: SignupPayload): Promise<SignupResponse> => {
    const response = await api.post('/auth/signup', payload);
    return response.data;
  },

  login: async (payload: LoginPayload): Promise<AuthResponse> => {
    const response = await api.post('/auth/login', payload);
    return response.data;
  },

  refreshToken: async (refreshToken: string): Promise<AuthResponse> => {
    const response = await api.post('/auth/refresh-token', { refreshToken });
    return response.data;
  }
};
