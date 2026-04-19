export interface Registerpayload {
  email: string;
  password: string;
  displayName: string;
}

export interface Loginpayload {
  email: string;
  password: string;
  displayName: string;
}

export interface UserData {
  id: string;
  email: string;
  displayName: string;
  createdAt: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}
export interface AuthResponse extends AuthTokens {
  user: UserData;
}
