export interface LoginPayload {
  email: string;
  password: string;
}

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  token: string;
}

export interface AuthResponse {
  user: AuthUser;
  token: string;
}