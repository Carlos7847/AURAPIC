// Authentication types matching backend
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  email: string;
  password: string;
  fullName?: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: import("./user").User;
}

export interface TokenPayload {
  sub: string; // userId
  email: string;
  role: import("./user").UserRole;
  iat: number;
  exp: number;
}

export interface PasswordResetRequest {
  email: string;
}

export interface PasswordResetConfirm {
  token: string;
  password: string;
}

export interface VerifyEmailRequest {
  token: string;
}
