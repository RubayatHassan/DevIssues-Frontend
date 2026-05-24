import api from './api';
import { Issue, CreateIssuePayload, UpdateIssuePayload } from '@/types';

export const issueService = {
  getAll: async (): Promise<Issue[]> => {
    const response = await api.get('/issues');
    return response.data;
  },

  getById: async (id: string): Promise<Issue> => {
    const response = await api.get(`/issues/${id}`);
    return response.data;
  },

  create: async (data: CreateIssuePayload): Promise<Issue> => {
    const response = await api.post('/issues', data);
    return response.data;
  },

  update: async (id: string, data: UpdateIssuePayload): Promise<Issue> => {
    const response = await api.patch(`/issues/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/issues/${id}`);
  }
};
