export interface AuthRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  id?: number;
  email: string;
  message?: string;
}
