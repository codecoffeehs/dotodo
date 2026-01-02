// types/auth.ts
export interface UserResponse {
  userId: string;
  initials: string;
}

export interface AuthApiResponse {
  token: string;
  userResponse: UserResponse;
}

export interface SignupPayload {
  fullName: string;
  username: string;
  password: string;
}

export interface LoginPayload {
  username: string;
  password: string;
}
