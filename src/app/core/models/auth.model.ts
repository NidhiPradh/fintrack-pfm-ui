export interface LoginRequest {
 email: string;
 password: string; 
}
export interface RegisterRequest {
   userId?: number;
   fullName: string; 
   email: string; 
   password: string; 
   countryId?: number;
   stateId?: number;
   districtId?: number;
   profilePicture?: File|null;
   phoneNumber?: string;
  }
export interface RefreshRequest {
   refreshToken: string; 
  }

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
export interface Country {
  countryId: number;
  countryName: string;
  countryCode: string;
}

export interface State {
  stateId: number;
  stateName: string;
  countryId: number;
}

export interface District {
  districtId: number;
  districtName: string;
  stateId: number;
}
