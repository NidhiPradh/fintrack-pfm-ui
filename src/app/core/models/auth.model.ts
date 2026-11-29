export interface LoginRequest { email: string; password: string; }
export interface RegisterRequest { fullName: string; email: string; password: string; }
export interface RefreshRequest { refreshToken: string; }

/** Shape expected from POST /auth/login and /auth/refresh. Adjust here if the API differs. */
export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  expiresAt?: string;
  user?: UserProfile;
}

export interface UserProfile {
  userId?: number;
  fullName: string;
  email: string;
}
