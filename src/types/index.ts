export interface User {
  id: string;
  email: string;
  name: string;
  role: string;
  createdAt?: string;
  updatedAt?: string;
  created_at?: string;
  updated_at?: string;
}

export interface Issue {
  id: string;
  title: string;
  description: string;
  status: 'open' | 'in-progress' | 'closed';
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  token: string;
  refreshToken: string;
  user: User;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface SignupPayload {
  email: string;
  password: string;
  name: string;
  role: string;
}

export interface SignupResponse {
  success: boolean;
  message: string;
  data: User;
}

export interface CreateIssuePayload {
  title: string;
  description: string;
}

export interface UpdateIssuePayload {
  title?: string;
  description?: string;
  status?: 'open' | 'in-progress' | 'closed';
}
