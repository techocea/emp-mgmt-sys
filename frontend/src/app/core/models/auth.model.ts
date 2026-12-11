export interface AuthRequest {
  Email: string;
  Password: string;
}

export interface AuthResponse {
  token: string;
  email: string;
  role: string;
}
